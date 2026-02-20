import { apiRequest } from "./client";

export interface PatientProfile {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: string;
    address?: string;
    profilePicture?: string;
    // Medical data
    bloodType?: string;
    allergies?: string[];
    conditions?: string[];
    emergencyContact?: {
        name: string;
        phone: string;
        relationship?: string;
    };
    vitals?: {
        bloodPressure?: string;
        heartRate?: string;
        temperature?: string;
        weight?: string;
        height?: string;
        respiratoryRate?: string;
        oxygenSaturation?: string;
    };
    lastVisit?: string;
}

/**
 * Fetch patient profile by User ID
 * This fetches the patient record associated with a user ID
 */
export async function fetchPatientProfile(userId: string): Promise<PatientProfile> {
    // The user requested to call the API like: /patients?user={userId}
    // We add a timestamp as a cache buster as seen in the user's example
    const timestamp = Date.now();
    const response = await apiRequest<any>(`/patients?user=${userId}&t=${timestamp}`);

    // Check if the API returned success: false explicitly (common in this backend)
    if (response && response.success === false) {
        const errorMsg = response.message || response.data?.message || "Failed to fetch patient data";
        // Handle specific "External API" error message nicely if it reoccurs
        if (errorMsg.toLowerCase().includes("external api")) {
            throw new Error(`External EMR Connection Error: ${response.data?.message || "Authentication required"}. Please verify hospital credentials.`);
        }
        throw new Error(errorMsg);
    }

    // Extract the patient array/object (matching the logic in PatientDashboard.tsx)
    // It can be a direct array, wrapped in .data, or wrapped in .docs (pagination)
    let patientData = null;
    if (Array.isArray(response)) {
        patientData = response[0];
    } else if (response && typeof response === 'object') {
        const list = response.data || response.docs;
        if (Array.isArray(list)) {
            patientData = list[0];
        } else if (response.id || response.user) {
            // Support single object responses
            patientData = response;
        }
    }

    if (!patientData) {
        throw new Error("Patient not found");
    }

    // Extract user info (often nested in 'user' field in this backend)
    const user = patientData.user || patientData;

    // Map to PatientProfile
    return {
        id: user.id || patientData.id,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || user.phoneNumber || "",
        gender: user.gender || patientData.gender,
        dateOfBirth: user.dateOfBirth || patientData.dateOfBirth,
        address: user.address || patientData.address,
        profilePicture: user.profilePicture || patientData.profilePicture,

        // Medical data - mappings based on common patterns in this codebase
        bloodType: patientData.bloodType || user.bloodType || "Unknown",
        allergies: patientData.allergies || user.allergies || [],
        conditions: patientData.conditions || user.conditions || [],
        emergencyContact: patientData.emergencyContact ? {
            name: patientData.emergencyContact.name,
            phone: patientData.emergencyContact.phone,
            relationship: patientData.emergencyContact.relationship
        } : undefined,
        vitals: patientData.vitals || undefined,
        lastVisit: patientData.lastVisit || undefined
    };
}
