import { TabPanel, TabView } from '@mantle-ui/react/tabview';

interface Props {
  tabs: { header: string; content: string }[];
}

/** Mantle UI の TabView を unstyled で使う。見た目は src/styles/mantle.css。 */
export default function DsTabs({ tabs }: Props) {
  return (
    <TabView
      unstyled
      pt={{
        root: { className: 'ds-tabs' },
        nav: { className: 'ds-tabs__nav' },
        inkbar: { className: 'ds-tabs__inkbar' },
        panelContainer: { className: 'ds-tabs__panels' },
      }}
    >
      {tabs.map((tab) => (
        <TabPanel
          key={tab.header}
          header={tab.header}
          unstyled
          pt={{
            header: (options) => ({
              className: 'ds-tabs__tab',
              'data-selected': options?.context.selected ? 'true' : undefined,
            }),
            headerAction: { className: 'ds-tabs__action' },
            content: { className: 'ds-tabs__content' },
          }}
        >
          {tab.content}
        </TabPanel>
      ))}
    </TabView>
  );
}
