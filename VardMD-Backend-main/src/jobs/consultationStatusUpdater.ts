// import cron from 'node-cron';
// import moment from 'moment-timezone';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// // cron.schedule('* * * * *', async () => {
// const runConsultationStatusUpdater = async () => {
//     console.log('Running consultation status updater...');

//     // Current server time in desired timezone
//     const now = moment().startOf('minute');

//     const consultations = await prisma.consultation.findMany({
//         where: {
//             status: {
//                 in: ['SCHEDULED', 'WAITING'],
//             },
//         },
//     });


//     for (const consultation of consultations) {
//         // Skip if startedAt is null
//         if (!consultation.startedAt) continue;

//         // DB time converted to desired timezone, minute-level precision
//         const startTime = moment.utc(consultation.startedAt as any).startOf('minute');

//         console.log("Function Logs:", {
//             id: consultation.id,
//             status: consultation.status,
//             startTime: startTime.format('YYYY-MM-DD hh:mm A'),
//             now: now.format('YYYY-MM-DD hh:mm A'),
//             isSame: startTime.isSame(now),
//         });

//         // 🔵 SCHEDULED → WAITING (exact same minute)
//         if (consultation.status === 'SCHEDULED' && startTime.isSame(now)) {
//             await prisma.consultation.update({
//                 where: { id: consultation.id },
//                 data: { status: 'WAITING' },
//             });
//             console.log(`Consultation ${consultation.id} moved to WAITING`);
//         }

//         // 🟢 WAITING → COMPLETED (5 minutes passed)
//         if (consultation.status === 'WAITING' && now.isSameOrAfter(startTime.clone().add(5, 'minutes'))) {
//             await prisma.consultation.update({
//                 where: { id: consultation.id },
//                 data: { status: 'COMPLETED' },
//             });
//             console.log(`Consultation ${consultation.id} moved to COMPLETED`);
//         }
//     }

//     console.log('Consultation status update done.');
//     // });
// }

// runConsultationStatusUpdater();
