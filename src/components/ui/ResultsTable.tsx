import { Check, X } from 'lucide-react';

import { ScrollFrame } from '@/components/ui/ScrollFrame';
import type { Cell, Column, ResultsTableData, Row } from '@/content/results';

// Every table scrolls inside its own wrapper instead of the page, so each one
// carries the narrowest width at which its columns still read. That floor only
// holds below md, where the frame scrolls anyway: from md up the frame is wide
// enough once the cells tighten, so the table fits it instead of scrolling.
const MIN_WIDTH: Record<ResultsTableData['id'], string> = {
  'field-quality': 'min-w-[60rem] md:min-w-0',
  efficiency: 'min-w-[40rem] md:min-w-0',
};

// The label column sticks from sm up, where a pinned column still leaves room
// for the numbers. Its background must be opaque so scrolled cells hide, and its
// colour is scoped to the right border so the row rule below keeps `--rule`.
const STICKY_LABEL = 'sm:sticky sm:left-0 sm:z-10 sm:border-r sm:border-r-line';
const STICKY_PLAIN = 'sm:bg-surface';
const STICKY_WASH = 'sm:bg-[color-mix(in_oklab,var(--accent)_10%,var(--surface))]';

// The label cell sets its own colour so a row highlight never collides with a
// second text colour utility.
const LABEL_CELL =
  'min-w-[10rem] max-w-[13rem] whitespace-normal px-2.5 py-2.5 text-left align-middle font-normal sm:px-3 sm:max-w-[18rem] md:min-w-[6.5rem] md:max-w-[8rem] md:px-1 lg:min-w-[8rem] lg:max-w-[11rem] lg:px-1.5 xl:min-w-[10rem] xl:max-w-[18rem] xl:px-3';
const CELL =
  'px-2.5 py-2.5 align-middle tabular-nums text-ink sm:px-3 md:px-0.5 lg:px-1.5 xl:px-3';

function classes(...parts: readonly string[]): string {
  return parts.filter((part) => part !== '').join(' ');
}

type GroupCell = { key: string; label?: string; span: number };

// Contiguous columns sharing a group label collapse into one header cell, and
// runs without a group become one empty cell so the spans stay aligned.
function groupHeaderCells(columns: readonly Column[]): GroupCell[] {
  const cells: GroupCell[] = [];

  for (const column of columns) {
    const previous = cells[cells.length - 1];

    if (previous !== undefined && previous.label === column.group) {
      previous.span += 1;
      continue;
    }

    cells.push({ key: column.id, label: column.group, span: 1 });
  }

  return cells;
}

function DirectionArrow({ direction }: { direction: 'lower' | 'higher' }) {
  return (
    <>
      <span aria-hidden="true" className="ml-1 md:ml-0.5 lg:ml-1 text-ink-muted">
        {direction === 'lower' ? '↓' : '↑'}
      </span>
      <span className="sr-only">{` (${direction} is better)`}</span>
    </>
  );
}

function CellValue({ cell }: { cell: Cell }) {
  if (cell.symbol !== undefined) {
    const isCheck = cell.symbol === 'check';

    return (
      <>
        {isCheck ? (
          <Check aria-hidden="true" className="size-4 text-accent" />
        ) : (
          <X aria-hidden="true" className="size-4 text-ink-muted" />
        )}
        <span className="sr-only">{isCheck ? 'Yes' : 'No'}</span>
      </>
    );
  }

  return (
    <>
      {cell.tone === 'best' ? (
        <strong className="font-semibold text-ink">{cell.value}</strong>
      ) : cell.tone === 'second' ? (
        <span className="underline decoration-line-strong decoration-2 underline-offset-2">
          {cell.value}
        </span>
      ) : (
        <span className={cell.value === 'n/a' ? 'text-ink-muted' : undefined}>{cell.value}</span>
      )}
      {cell.tone === 'best' ? <span className="sr-only"> (best)</span> : null}
      {cell.tone === 'second' ? <span className="sr-only"> (second best)</span> : null}
    </>
  );
}

function CellsRow({
  row,
  columns,
  isLast,
}: {
  row: Row;
  columns: readonly Column[];
  isLast: boolean;
}) {
  const rule = classes(
    isLast ? '' : 'border-b border-rule',
    row.dividerBefore ? 'border-t-2 border-line-strong' : '',
  );
  const labelClassName = classes(
    LABEL_CELL,
    rule,
    STICKY_LABEL,
    row.highlight
      ? classes('table-accent-bar text-ink font-semibold', STICKY_WASH)
      : classes('text-ink-muted', STICKY_PLAIN),
  );

  return (
    <tr className={row.highlight ? 'bg-accent-wash' : undefined}>
      <th scope="row" className={labelClassName}>
        {row.label}
      </th>
      {row.cells.map((cell, index) => {
        // Cells line up with the columns after the row header, by position.
        const column = columns[index + 1];
        const align = column?.align === 'end' ? 'text-right' : 'text-left';

        return (
          <td key={column ? column.id : index} className={classes(CELL, rule, align)}>
            <CellValue cell={cell} />
          </td>
        );
      })}
    </tr>
  );
}

// A results table as a figure: a full-width editorial header that names the
// table, explains what it measures and states how it was measured, then a
// screen-reader caption, direction arrows with spelled-out suffixes, and a
// keyboard-scrollable frame.
export function ResultsTable({ data }: { data: ResultsTableData }) {
  const captionId = `${data.id}-caption`;
  const groups = groupHeaderCells(data.columns);
  const hasGroups = data.columns.some((column) => column.group !== undefined);
  const lastRow = data.rows.length - 1;

  return (
    <figure className="min-w-0 border-t border-line pt-6 lg:pt-8">
      <figcaption className="grid gap-y-4 md:grid-cols-12 md:items-start md:gap-x-6 md:gap-y-5 xl:gap-x-8">
        <h3 className="text-h3 text-ink md:col-span-12 xl:col-span-3">{data.title}</h3>
        <p
          data-caption-block=""
          className="text-body text-ink-muted md:col-span-7 xl:col-span-5 xl:col-start-4"
        >
          {data.lead}
        </p>
        <div className="min-w-0 md:col-span-5 md:border-l md:border-line md:pl-6 xl:col-span-4 xl:col-start-9">
          <p className="text-caption uppercase text-ink-muted">How it was measured</p>
          <p data-caption-block="" className="mt-2 text-small text-ink-muted">
            {data.prototype}
          </p>
        </div>
      </figcaption>

      <ScrollFrame
        labelledBy={captionId}
        hint="Scroll sideways to see every column."
        hintClassName="mt-3 text-small text-ink-muted"
        className="mt-6 w-full max-w-full overflow-x-auto overscroll-x-contain rounded-panel border border-line bg-surface [contain:paint] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:mt-7"
      >
        <table
          data-table={data.id}
          className={`${MIN_WIDTH[data.id]} w-full border-separate border-spacing-0 text-left text-small text-ink md:text-[0.75rem] lg:text-small`}
        >
          <caption id={captionId} className="sr-only">
            {data.caption}
          </caption>
          <thead>
            {hasGroups ? (
              <tr>
                {groups.map((group) =>
                  group.label === undefined ? (
                    <td key={group.key} colSpan={group.span} className="border-b border-rule" />
                  ) : (
                    <th
                      key={group.key}
                      scope="colgroup"
                      colSpan={group.span}
                      className="border-b border-rule px-2.5 py-2 text-center text-caption uppercase text-ink-muted sm:px-3 md:px-0.5 lg:px-1.5 xl:px-3"
                    >
                      {group.label}
                    </th>
                  ),
                )}
              </tr>
            ) : null}
            <tr>
              {data.columns.map((column, index) => (
                <th
                  key={column.id}
                  scope="col"
                  className={classes(
                    'border-b border-rule px-2.5 pb-2.5 pt-3 align-bottom font-semibold text-ink sm:px-3 md:px-0.5 lg:px-1.5 xl:px-3',
                    column.align === 'end' ? 'text-right' : 'text-left',
                    index === 0 ? classes(STICKY_LABEL, 'sm:bg-surface') : '',
                  )}
                >
                  <span className="flex min-h-[2.4em] items-end">
                    <span className="block leading-[1.2]">
                      {column.label}
                      {column.direction ? <DirectionArrow direction={column.direction} /> : null}
                    </span>
                  </span>
                  <span className="mt-1 block text-caption font-normal normal-case tracking-normal text-ink-muted">
                    {column.unit ?? '\u00a0'}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, index) => (
              <CellsRow
                key={row.id}
                row={row}
                columns={data.columns}
                isLast={index === lastRow}
              />
            ))}
          </tbody>
        </table>
      </ScrollFrame>
    </figure>
  );
}
