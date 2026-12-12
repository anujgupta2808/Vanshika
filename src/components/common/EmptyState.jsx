import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'No matching items were found.',
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#BDEBE5] bg-[#F8FCFB] px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF5EF] text-[#078F86]">
        <Icon className="h-7 w-7" />
      </div>
      <h4 className="mt-4 text-base font-bold text-[#203247]">{title}</h4>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#64748B]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
