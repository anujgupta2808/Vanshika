import { createContext, useContext, useEffect, useState } from 'react';
import { DOCTORS_DATA } from '../data/doctorsData';
import { MEDICINES_DATA } from '../data/pharmacyData';
import {
  INITIAL_BLOOD_DONORS,
  INITIAL_BLOOD_REQUESTS,
  INITIAL_BLOOD_STOCK,
  INITIAL_ORGAN_DONORS,
  INITIAL_ORGAN_REQUESTS,
} from '../data/donationsData';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_LAB_REPORTS,
  INITIAL_MEDICAL_RECORDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPERATION_THEATRES,
  INITIAL_PATIENTS,
  INITIAL_PAYMENTS,
  INITIAL_PHARMACY_ORDERS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_SURGERIES,
} from '../data/hospitalRecordsData';
import { generateDemoId } from '../utils/formatters';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const HospitalContext = createContext(null);

export function HospitalProvider({ children }) {
  const [doctors, setDoctors] = useState(() => loadFromStorage('doctors', DOCTORS_DATA));
  const [patients, setPatients] = useState(() => loadFromStorage('patients', INITIAL_PATIENTS));
  const [appointments, setAppointments] = useState(() => loadFromStorage('appointments', INITIAL_APPOINTMENTS));
  const [bloodStock, setBloodStock] = useState(() => loadFromStorage('blood_stock', INITIAL_BLOOD_STOCK));
  const [bloodDonors, setBloodDonors] = useState(() => loadFromStorage('blood_donors', INITIAL_BLOOD_DONORS));
  const [bloodRequests, setBloodRequests] = useState(() => loadFromStorage('blood_requests', INITIAL_BLOOD_REQUESTS));
  const [organDonors, setOrganDonors] = useState(() => loadFromStorage('organ_donors', INITIAL_ORGAN_DONORS));
  const [organRequests, setOrganRequests] = useState(() => loadFromStorage('organ_requests', INITIAL_ORGAN_REQUESTS));
  const [medicines, setMedicines] = useState(() => loadFromStorage('medicines', MEDICINES_DATA));
  const [cart, setCart] = useState(() => loadFromStorage('cart', []));
  const [pharmacyOrders, setPharmacyOrders] = useState(() =>
    loadFromStorage('pharmacy_orders', INITIAL_PHARMACY_ORDERS)
  );
  const [operationTheatres, setOperationTheatres] = useState(() =>
    loadFromStorage('operation_theatres', INITIAL_OPERATION_THEATRES)
  );
  const [surgeries, setSurgeries] = useState(() => loadFromStorage('surgeries', INITIAL_SURGERIES));
  const [payments, setPayments] = useState(() => loadFromStorage('payments', INITIAL_PAYMENTS));
  const [medicalRecords, setMedicalRecords] = useState(() =>
    loadFromStorage('medical_records', INITIAL_MEDICAL_RECORDS)
  );
  const [prescriptions, setPrescriptions] = useState(() => loadFromStorage('prescriptions', INITIAL_PRESCRIPTIONS));
  const [labReports, setLabReports] = useState(() => loadFromStorage('lab_reports', INITIAL_LAB_REPORTS));
  const [notifications, setNotifications] = useState(() => loadFromStorage('notifications', INITIAL_NOTIFICATIONS));
  const [inquiries, setInquiries] = useState(() => loadFromStorage('inquiries', []));

  useEffect(() => saveToStorage('doctors', doctors), [doctors]);
  useEffect(() => saveToStorage('patients', patients), [patients]);
  useEffect(() => saveToStorage('appointments', appointments), [appointments]);
  useEffect(() => saveToStorage('blood_stock', bloodStock), [bloodStock]);
  useEffect(() => saveToStorage('blood_donors', bloodDonors), [bloodDonors]);
  useEffect(() => saveToStorage('blood_requests', bloodRequests), [bloodRequests]);
  useEffect(() => saveToStorage('organ_donors', organDonors), [organDonors]);
  useEffect(() => saveToStorage('organ_requests', organRequests), [organRequests]);
  useEffect(() => saveToStorage('medicines', medicines), [medicines]);
  useEffect(() => saveToStorage('cart', cart), [cart]);
  useEffect(() => saveToStorage('pharmacy_orders', pharmacyOrders), [pharmacyOrders]);
  useEffect(() => saveToStorage('operation_theatres', operationTheatres), [operationTheatres]);
  useEffect(() => saveToStorage('surgeries', surgeries), [surgeries]);
  useEffect(() => saveToStorage('payments', payments), [payments]);
  useEffect(() => saveToStorage('medical_records', medicalRecords), [medicalRecords]);
  useEffect(() => saveToStorage('prescriptions', prescriptions), [prescriptions]);
  useEffect(() => saveToStorage('lab_reports', labReports), [labReports]);
  useEffect(() => saveToStorage('notifications', notifications), [notifications]);
  useEffect(() => saveToStorage('inquiries', inquiries), [inquiries]);

  // Helper notification push
  const pushNotification = (targetRole, title, message) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        targetRole,
        title,
        message,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
  };

  // Doctor CRUD
  const addDoctor = (doctorInput) => {
    const newDoctor = {
      id: `doc-${Date.now()}`,
      image: '/images/doc-rajesh.jpg',
      rating: 4.8,
      reviewCount: 120,
      patientsTreated: '250+',
      recoveryRate: '97%',
      availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      timeSlots: ['10:00 AM', '11:30 AM', '03:00 PM', '05:00 PM'],
      languages: ['English', 'Hindi'],
      verified: true,
      featured: false,
      ...doctorInput,
      experienceYears: Number(doctorInput.experienceYears) || 5,
      consultationFee: Number(doctorInput.consultationFee) || 700,
    };
    setDoctors((prev) => [newDoctor, ...prev]);
    return newDoctor;
  };

  const updateDoctor = (id, updates) => {
    setDoctors((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  };

  const deleteDoctor = (id) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
  };

  // Patient CRUD
  const addPatient = (patientInput) => {
    const newPatient = {
      id: patientInput.id || generateDemoId('PAT'),
      status: 'Active',
      lastVisit: new Date().toISOString().split('T')[0],
      vitals: {
        heartRate: 74,
        bloodPressure: '120/78',
        bloodSugar: 96,
        spo2: '99%',
        temperature: '98.4°F',
      },
      weeklyActivity: [],
      ...patientInput,
    };
    setPatients((prev) => {
      if (prev.some((p) => p.email?.toLowerCase() === newPatient.email?.toLowerCase())) return prev;
      return [newPatient, ...prev];
    });
    return newPatient;
  };

  // Appointments
  const bookAppointment = (booking) => {
    const newApt = {
      id: `APT-2026-${Math.floor(100 + Math.random() * 899)}`,
      status: booking.status || 'Confirmed',
      paymentStatus: booking.paymentStatus || 'Unpaid',
      ...booking,
    };
    setAppointments((prev) => [newApt, ...prev]);
    pushNotification(
      'patient',
      'Appointment Booked',
      `Booking ${newApt.id} with ${newApt.doctorName} on ${newApt.date} at ${newApt.time}.`
    );
    pushNotification(
      'receptionist',
      'New Appointment Created',
      `${newApt.patientName} booked ${newApt.department} (${newApt.id}).`
    );
    return newApt;
  };

  const updateAppointment = (id, updates) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const cancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a))
    );
  };

  // Blood Bank
  const updateBloodGroupUnits = (group, deltaOrNewUnits, isAbsolute = false) => {
    setBloodStock((prev) =>
      prev.map((item) => {
        if (item.group !== group) return item;
        const nextUnits = Math.max(0, isAbsolute ? Number(deltaOrNewUnits) : item.units + Number(deltaOrNewUnits));
        let status = 'Optimal';
        if (nextUnits <= item.minThreshold) status = 'Critical Need';
        else if (nextUnits <= item.minThreshold * 1.6) status = 'Low Alert';
        else if (nextUnits <= item.minThreshold * 2.5) status = 'Adequate';
        return { ...item, units: nextUnits, status };
      })
    );
  };

  const registerBloodDonor = (donor) => {
    const record = {
      id: generateDemoId('bd'),
      lastDonated: new Date().toISOString().split('T')[0],
      units: 1,
      status: 'Scheduled',
      ...donor,
    };
    setBloodDonors((prev) => [record, ...prev]);
    updateBloodGroupUnits(record.bloodGroup, 1, false);
    pushNotification('admin', 'New Blood Donor Registered', `${record.name} pledged ${record.bloodGroup} blood.`);
    return record;
  };

  const updateBloodDonorStatus = (id, status) => {
    setBloodDonors((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  };

  const submitBloodRequest = (req) => {
    const record = {
      id: generateDemoId('br'),
      requestedDate: new Date().toISOString().split('T')[0],
      status: 'Pending Review',
      ...req,
    };
    setBloodRequests((prev) => [record, ...prev]);
    pushNotification('admin', 'Blood Unit Request', `${record.unitsRequired} unit(s) of ${record.bloodGroup} requested.`);
    return record;
  };

  const updateBloodRequestStatus = (id, status) => {
    setBloodRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  // Organ Donation
  const registerOrganDonor = (donor) => {
    const record = {
      id: generateDemoId('od'),
      pledgeDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification',
      ...donor,
    };
    setOrganDonors((prev) => [record, ...prev]);
    pushNotification('admin', 'New Organ Donor Pledge', `${record.fullName} pledged ${record.organsPledged.join(', ')}.`);
    return record;
  };

  const updateOrganDonorStatus = (id, status) => {
    setOrganDonors((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  };

  const registerOrganRequest = (req) => {
    const record = {
      id: generateDemoId('or'),
      registeredDate: new Date().toISOString().split('T')[0],
      status: 'Forwarded to Authority',
      ...req,
    };
    setOrganRequests((prev) => [record, ...prev]);
    return record;
  };

  const updateOrganRequestStatus = (id, status) => {
    setOrganRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  // Pharmacy & Cart
  const addMedicine = (med) => {
    const newMed = {
      id: `med-${Date.now()}`,
      accent: 'mint',
      originalPrice: Number(med.price) + 25,
      ...med,
      price: Number(med.price),
      stock: Number(med.stock),
    };
    setMedicines((prev) => [newMed, ...prev]);
    return newMed;
  };

  const updateMedicine = (id, updates) => {
    setMedicines((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
  };

  const deleteMedicine = (id) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const addToCart = (medicine, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === medicine.id);
      if (existing) {
        return prev.map((item) =>
          item.id === medicine.id
            ? { ...item, qty: Math.min(medicine.stock, item.qty + qty) }
            : item
        );
      }
      return [...prev, { ...medicine, qty }];
    });
  };

  const updateCartQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.min(item.stock || 99, qty) } : item))
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const placePharmacyOrder = ({ patientId, patientName, deliveryAddress, items, total, paymentStatus = 'Paid' }) => {
    const order = {
      id: generateDemoId('ORD'),
      patientId: patientId || 'GUEST-DEMO',
      patientName: patientName || 'Guest Patient',
      items,
      total,
      date: new Date().toISOString().split('T')[0],
      status: paymentStatus === 'Paid' ? 'Confirmed (Demo Dispatch)' : 'Payment Failed',
      deliveryAddress,
    };

    if (paymentStatus === 'Paid') {
      setPharmacyOrders((prev) => [order, ...prev]);
      setMedicines((prev) =>
        prev.map((m) => {
          const ordered = items.find((i) => i.id === m.id);
          return ordered ? { ...m, stock: Math.max(0, m.stock - ordered.qty) } : m;
        })
      );
      clearCart();
    }
    return order;
  };

  // Payments
  const recordPayment = ({ patientId, patientName, service, category, amount, method, status = 'Paid', appointmentId }) => {
    const txn = {
      id: generateDemoId('TXN'),
      patientId: patientId || 'PAT-1001',
      patientName: patientName || 'Alex Johnson',
      service,
      category: category || 'Consultation',
      amount: Number(amount),
      date: new Date().toISOString().split('T')[0],
      method: `${method} (Simulated)`,
      status,
    };
    setPayments((prev) => [txn, ...prev]);
    if (status === 'Paid' && appointmentId) {
      updateAppointment(appointmentId, { paymentStatus: 'Paid', status: 'Confirmed' });
    }
    return txn;
  };

  // Surgery & OT
  const toggleOperationTheatreStatus = (id) => {
    setOperationTheatres((prev) =>
      prev.map((ot) =>
        ot.id === id ? { ...ot, status: ot.status === 'Available' ? 'Occupied' : 'Available' } : ot
      )
    );
  };

  const addSurgery = (surgery) => {
    const newSurg = {
      id: generateDemoId('SURG'),
      status: 'Scheduled',
      ...surgery,
    };
    setSurgeries((prev) => [newSurg, ...prev]);
    return newSurg;
  };

  const updateSurgeryStatus = (id, status) => {
    setSurgeries((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  // Records & Prescriptions
  const addMedicalRecord = (rec) => {
    const newRec = {
      id: generateDemoId('REC'),
      date: new Date().toISOString().split('T')[0],
      ...rec,
    };
    setMedicalRecords((prev) => [newRec, ...prev]);
    return newRec;
  };

  const addPrescription = (rx) => {
    const newRx = {
      id: generateDemoId('RX'),
      date: new Date().toISOString().split('T')[0],
      ...rx,
    };
    setPrescriptions((prev) => [newRx, ...prev]);
    return newRx;
  };

  // Notifications & Inquiries
  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = (role) => {
    setNotifications((prev) =>
      prev.map((n) => (!role || n.targetRole === role ? { ...n, read: true } : n))
    );
  };

  const submitInquiry = (inquiry) => {
    const record = {
      id: generateDemoId('INQ'),
      date: new Date().toISOString().split('T')[0],
      status: 'Open',
      ...inquiry,
    };
    setInquiries((prev) => [record, ...prev]);
    pushNotification('receptionist', 'New Contact Inquiry', `${record.name} sent a message regarding ${record.subject}.`);
    return record;
  };

  const resetDemoData = () => {
    setDoctors(DOCTORS_DATA);
    setPatients(INITIAL_PATIENTS);
    setAppointments(INITIAL_APPOINTMENTS);
    setBloodStock(INITIAL_BLOOD_STOCK);
    setBloodDonors(INITIAL_BLOOD_DONORS);
    setBloodRequests(INITIAL_BLOOD_REQUESTS);
    setOrganDonors(INITIAL_ORGAN_DONORS);
    setOrganRequests(INITIAL_ORGAN_REQUESTS);
    setMedicines(MEDICINES_DATA);
    setCart([]);
    setPharmacyOrders(INITIAL_PHARMACY_ORDERS);
    setOperationTheatres(INITIAL_OPERATION_THEATRES);
    setSurgeries(INITIAL_SURGERIES);
    setPayments(INITIAL_PAYMENTS);
    setMedicalRecords(INITIAL_MEDICAL_RECORDS);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    setLabReports(INITIAL_LAB_REPORTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setInquiries([]);
  };

  return (
    <HospitalContext.Provider
      value={{
        doctors,
        addDoctor,
        updateDoctor,
        deleteDoctor,
        patients,
        addPatient,
        appointments,
        bookAppointment,
        updateAppointment,
        cancelAppointment,
        bloodStock,
        updateBloodGroupUnits,
        bloodDonors,
        registerBloodDonor,
        updateBloodDonorStatus,
        bloodRequests,
        submitBloodRequest,
        updateBloodRequestStatus,
        organDonors,
        registerOrganDonor,
        updateOrganDonorStatus,
        organRequests,
        registerOrganRequest,
        updateOrganRequestStatus,
        medicines,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        pharmacyOrders,
        placePharmacyOrder,
        operationTheatres,
        toggleOperationTheatreStatus,
        surgeries,
        addSurgery,
        updateSurgeryStatus,
        payments,
        recordPayment,
        medicalRecords,
        addMedicalRecord,
        prescriptions,
        addPrescription,
        labReports,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        inquiries,
        submitInquiry,
        resetDemoData,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export const useHospital = () => {
  const ctx = useContext(HospitalContext);
  if (!ctx) throw new Error('useHospital must be used inside HospitalProvider');
  return ctx;
};
