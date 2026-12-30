export default function DepartmentActivity({ departments }) {
  return (
    <article className="spatial-panel flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg xl:col-span-5">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Department Activity</h2>
          <p className="font-body text-body-sm text-on-surface-variant">Illustrative load and staffing allocation</p>
        </div>
        <span className="font-label text-label-md text-primary">{departments.length} Departments</span>
      </header>
      <div className="flex flex-col gap-gutter-md">
        {departments.map((department) => (
          <div key={department.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-lg text-on-surface">{department.name}</span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {department.detail} · <strong style={{ color: department.color }}>{department.load}%</strong>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-low">
              <div className="h-full rounded-full" style={{ width: `${department.load}%`, backgroundColor: department.color }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
