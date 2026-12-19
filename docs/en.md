# Prix granulés et bois bûche

Wood pellet price index (Propellet / ADEME) to follow your wood heating cost

## Installation

In Gladys, open **Integrations**, then the external integrations store, search for **Prix granulés et bois bûche** and click **Install**.

## Configuration

Open the **Configuration** tab. The only setting is the refresh interval (default 6 hours: the index changes once a quarter). The **Test the Propellet source** button checks that the index can be read. No account or API key is needed. The service is cloud only and covers France.

## Devices

Scan for devices and add **Propellet pellet price index**. It has one sensor per price, in euros TTC, with history: bulk (€/t), 15 kg bag, pallet, and energy cost per kWh for bag and bulk. Values come from the national quarterly index published by Propellet with the CEEB; wood logs are not covered yet.

## Scenes and dashboards

- Trigger **New pellet price index**: fired when a new quarter index appears. Variables: period, bulk price, bag price, previous bulk price.
- Action **Refresh pellet prices**: reads the index now. Outputs: period, bulk price, bag price.
- Widget **Pellet prices**: live prices and a refresh button.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/issues).
