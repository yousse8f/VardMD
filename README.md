# VardMD - VardMD (Vard Medical Doctor)

![VardMD Logo](https://img.shields.io/badge/VardMD-Telemedicine%20Platform-blue?style=for-the-badge)

## **Overview**

VardMD is a comprehensive telemedicine platform designed to connect patients with healthcare providers remotely. This platform provides a seamless experience for virtual consultations, medical record management, prescription services, and real-time video calls between doctors and patients.

## **Features**

### **For Patients**
- **Virtual Consultations**: Book and attend video appointments with healthcare providers
- **Medical Records**: Access and manage personal health history
- **Prescription Management**: View prescriptions and medication schedules
- **Secure Messaging**: Communicate safely with doctors and healthcare staff
- **Appointment Scheduling**: Easy booking system with calendar integration
- **Payment Integration**: Secure online payment processing for consultations

### **For Healthcare Providers**
- **Patient Management**: Comprehensive patient database and records
- **Video Consultations**: HD video calling with screen sharing capabilities
- **Prescription Writing**: Digital prescription generation and management
- **Schedule Management**: Flexible calendar and appointment system
- **Clinical Notes**: Detailed patient encounter documentation
- **Analytics Dashboard**: Patient statistics and practice insights

### **Platform Features**
- **Real-time Communication**: WebSocket-based instant messaging
- **Secure Authentication**: Multi-factor authentication and role-based access
- **Data Privacy**: HIPAA-compliant data handling and encryption
- **Mobile Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Multi-language Support**: Arabic and English interface options
- **Cloud Storage**: Secure file storage for medical documents and images

## **Technology Stack**

### **Frontend**
- **React 18** - Modern UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **React Query** - Server state management
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client for API requests

### **Backend**
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - Type-safe development
- **Prisma** - Database ORM and toolkit
- **Socket.io** - Real-time bidirectional communication
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Winston** - Logging framework

### **Database & Storage**
- **PostgreSQL** - Primary database (via Prisma)
- **AWS S3** - Cloud file storage
- **Cloudinary** - Image and video management

### **Communication & Payments**
- **SendGrid** - Email services
- **Paystack** - Payment processing
- **Twilio** - SMS and voice services

## **Installation**

### **Prerequisites**
- Node.js (v18 or higher)
- npm or yarn package manager
- PostgreSQL database
- Git

### **Setup Instructions**

#### **1. Clone the Repository**
```bash
git clone https://github.com/yousse8f/VardMD.git
cd VardMD
```

#### **2. Backend Setup**
```bash
cd VardMD-Backend-main

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials and API keys

# Generate Prisma client
npm run prisma:generate

# Push database schema
npm run prisma:push

# Seed the database (optional)
npm run prisma:seed

# Start development server
npm run dev
```

#### **3. Frontend Setup**
```bash
cd ../VardMD-Frontend-master

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your backend URL

# Start development server
npm run dev
```

#### **4. Docker Setup (Optional)**
```bash
# From the root directory
cd VardMD-Backend-main

# Build and start containers
npm run docker:up

# View logs
npm run docker:logs

# Stop containers
npm run docker:down
```

## **Environment Variables**

### **Backend (.env)**
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/vardmd"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRE="7d"

# Email Services
SENDGRID_API_KEY="your-sendgrid-api-key"
EMAIL_FROM="noreply@vardmd.com"

# Payment
PAYSTACK_SECRET_KEY="your-paystack-secret-key"

# Cloud Storage
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="vardmd-storage"

# Other Services
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-cloudinary-key"
CLOUDINARY_API_SECRET="your-cloudinary-secret"
```

### **Frontend (.env)**
```env
VITE_API_URL="http://localhost:3001"
VITE_SOCKET_URL="http://localhost:3001"
```

## **API Documentation**

The backend API is documented using Postman collections. Import the following files to test the API:

- `VardMD_Backend_APIs.postman_collection.json`
- `VardMD_Environment.postman_environment.json`

### **Key API Endpoints**

#### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh
- `POST /api/auth/logout` - User logout

#### **Appointments**
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

#### **Users**
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/doctors` - List doctors

## **Deployment**

### **Backend Deployment**
```bash
# Build the application
npm run build

# Start production server
npm start
```

### **Frontend Deployment**
```bash
# Build for production
npm run build

# Preview build
npm run preview
```

### **Docker Deployment**
The project includes Docker configuration for easy deployment:

- `Dockerfile` - Backend container configuration
- `docker-compose.yml` - Multi-container setup
- `deploy-alternative.yml` - Alternative deployment configuration

## **Contributing**

We welcome contributions to VardMD! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### **Development Guidelines**
- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Follow the existing code style

## **License**

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## **Support**

For support and questions:

- **Email**: support@vardmd.com
- **GitHub Issues**: [Create an issue](https://github.com/yousse8f/VardMD/issues)
- **Documentation**: [Project Wiki](https://github.com/yousse8f/VardMD/wiki)

## **Acknowledgments**

- Thanks to all healthcare providers who helped shape this platform
- Special thanks to the open-source community for the amazing tools and libraries
- Built with passion for making healthcare accessible to everyone

---

**VardMD** - *Bringing Healthcare to Your Fingertips*
