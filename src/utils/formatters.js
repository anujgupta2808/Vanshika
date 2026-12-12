export const assetUrl = (path = '') => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
};

export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const generateDemoId = (prefix) => {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${random}`;
};

export const getStatusBadgeClasses = (status = '') => {
  const normalized = status.toLowerCase();
  if (
    ['confirmed', 'paid', 'available', 'optimal', 'verified', 'verified pledge', 'ready', 'delivered', 'completed', 'approved', 'active', 'recovered'].includes(
      normalized
    )
  ) {
    return 'bg-[#DDF5EF] text-[#078F86] border border-[#BDEBE5]';
  }
  if (['pending', 'pending review', 'pending verification', 'scheduled', 'adequate', 'under evaluation', 'in progress', 'checked-in', 'under follow-up'].includes(normalized)) {
    return 'bg-[#FFF0E9] text-[#C85A3F] border border-[#FFE0D3]';
  }
  if (['cancelled', 'rejected', 'failed', 'critical need', 'low alert', 'occupied', 'emergency', 'unpaid', 'refunded'].includes(normalized)) {
    return 'bg-rose-50 text-rose-700 border border-rose-200';
  }
  return 'bg-slate-100 text-slate-700 border border-slate-200';
};
