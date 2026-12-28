interface LabeledColumn {
  id: string;
  columnDef: { header?: unknown; meta?: { label?: string } };
}

function formatColumnId(id: string): string {
  return id
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function getColumnLabel({ id, columnDef }: LabeledColumn): string {
  const { header, meta } = columnDef;
  if (meta?.label) return meta.label;

  return typeof header === "string" && header ? header : formatColumnId(id);
}
