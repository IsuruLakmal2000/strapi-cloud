import type { Schema, Struct } from '@strapi/strapi';

export interface SharedFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_cards';
  info: {
    description: 'Component for displaying features in the "Why Choose ToolScan?" section, defined in src/app/page.tsx';
    displayName: 'Feature Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    iconName: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedListItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_list_items';
  info: {
    description: 'Component for displaying list items in the "Key Features List" section, defined in src/app/page.tsx';
    displayName: 'List Item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SharedStepCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_step_cards';
  info: {
    description: 'Component for displaying steps in the "How It Works" section, defined in src/app/page.tsx';
    displayName: 'Step Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    iconName: Schema.Attribute.String;
    number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.feature-card': SharedFeatureCard;
      'shared.list-item': SharedListItem;
      'shared.step-card': SharedStepCard;
    }
  }
}
