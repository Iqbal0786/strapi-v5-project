import type { Schema, Struct } from '@strapi/strapi';

export interface CardCard extends Struct.ComponentSchema {
  collectionName: 'components_card_cards';
  info: {
    displayName: 'Card';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    subHeading: Schema.Attribute.String & Schema.Attribute.Required;
    titile: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComparisonTableComparisonTable extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_comparison_tables';
  info: {
    description: 'Insurance product comparison table with columns and rows.';
    displayName: 'Comparison Table';
    icon: 'layout';
  };
  attributes: {
    columns: Schema.Attribute.Component<'comparison-table.table-column', true> &
      Schema.Attribute.Required;
    featureColumnLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Benefits'>;
    rows: Schema.Attribute.Component<'comparison-table.table-row', true> &
      Schema.Attribute.Required;
    serialNumberLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'S.No.'>;
    showSerialNumber: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComparisonTableSubTableRow extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_sub_table_rows';
  info: {
    description: 'A data row inside a sub-table. Add one cell per column.';
    displayName: 'Sub Table Row';
    icon: 'bulletList';
  };
  attributes: {
    cells: Schema.Attribute.Component<'comparison-table.table-cell', true> &
      Schema.Attribute.Required;
  };
}

export interface ComparisonTableTableCell extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_table_cells';
  info: {
    description: 'A single cell value in a table row.';
    displayName: 'Table Cell';
    icon: 'pencil';
  };
  attributes: {
    value: Schema.Attribute.Text;
  };
}

export interface ComparisonTableTableColumn extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_table_columns';
  info: {
    description: 'Column header for comparison table. Use columnGroupLabel to group columns under a spanning header.';
    displayName: 'Table Column';
    icon: 'grid';
  };
  attributes: {
    columnGroupLabel: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    textAlign: Schema.Attribute.Enumeration<['start', 'center', 'end']> &
      Schema.Attribute.DefaultTo<'center'>;
  };
}

export interface ComparisonTableTableRow extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_table_rows';
  info: {
    description: 'A row in the comparison table. Pick rowType first, then fill relevant fields.';
    displayName: 'Table Row';
    icon: 'bulletList';
  };
  attributes: {
    cells: Schema.Attribute.Component<'comparison-table.table-cell', true>;
    cellType: Schema.Attribute.Enumeration<['text', 'icon']> &
      Schema.Attribute.DefaultTo<'text'>;
    description: Schema.Attribute.Text;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.Text;
    noteContent: Schema.Attribute.RichText;
    rowType: Schema.Attribute.Enumeration<
      ['section_header', 'sub_header', 'data', 'note', 'sub_table']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'data'>;
    serialNumber: Schema.Attribute.String;
    subTableHeaders: Schema.Attribute.Component<
      'comparison-table.table-cell',
      true
    >;
    subTableLabel: Schema.Attribute.String;
    subTableRows: Schema.Attribute.Component<
      'comparison-table.sub-table-row',
      true
    >;
    textAlign: Schema.Attribute.Enumeration<['start', 'center', 'end']> &
      Schema.Attribute.DefaultTo<'center'>;
  };
}

export interface HeroHero extends Struct.ComponentSchema {
  collectionName: 'components_hero_heroes';
  info: {
    displayName: 'Hero';
    icon: 'code';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    videoUrl: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'card.card': CardCard;
      'comparison-table.comparison-table': ComparisonTableComparisonTable;
      'comparison-table.sub-table-row': ComparisonTableSubTableRow;
      'comparison-table.table-cell': ComparisonTableTableCell;
      'comparison-table.table-column': ComparisonTableTableColumn;
      'comparison-table.table-row': ComparisonTableTableRow;
      'hero.hero': HeroHero;
    }
  }
}
