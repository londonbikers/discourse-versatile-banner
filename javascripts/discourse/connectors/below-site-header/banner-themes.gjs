import Component from "@glimmer/component";
import { service } from "@ember/service";
import PluginOutlet from "discourse/components/plugin-outlet";

// LB customisation: exposes a "custom-banner" outlet below the site header,
// shown to members and/or anonymous visitors per the theme settings.
// Replaces templates/connectors/below-site-header/banner-themes.hbs, since
// current Discourse no longer loads .hbs files in themes.
export default class BannerThemes extends Component {
  @service currentUser;

  get shouldShow() {
    return this.currentUser
      ? settings.show_for_members
      : settings.show_for_anon;
  }

  <template>
    {{#if this.shouldShow}}
      <PluginOutlet @name="custom-banner" />
    {{/if}}
  </template>
}
