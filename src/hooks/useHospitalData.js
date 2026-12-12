import { useHospital } from '../context/HospitalContext';
import { useAuth } from '../context/AuthContext';

export function useHospitalData() {
  const hospital = useHospital();
  const auth = useAuth();

  const totalBloodUnits = hospital.bloodStock.reduce((sum, item) => sum + item.units, 0);
  const totalRegisteredBloodDonors =
    5240 + (hospital.bloodDonors.length - 4);
  const totalRegisteredOrganDonors =
    12500 + (hospital.organDonors.length - 2);
  const cartCount = hospital.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = hospital.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return {
    ...hospital,
    auth,
    metrics: {
      totalBloodUnits,
      totalRegisteredBloodDonors,
      totalRegisteredOrganDonors,
      cartCount,
      cartSubtotal,
    },
  };
}
