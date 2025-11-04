import { Version } from '@microsoft/sp-core-library';
import {
  BaseClientSideWebPart,
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-webpart-base';
import { escape } from '@microsoft/sp-lodash-subset';

import styles from './DcmsCentraleWebPart.module.scss';
import * as strings from 'DcmsCentraleWebPartStrings';

export interface IDcmsCentraleWebPartProps {
  title: string;
  subtitle: string;
  showNavigation: boolean;
}

export default class DcmsCentraleWebPart extends BaseClientSideWebPart<IDcmsCentraleWebPartProps> {

  public render(): void {
    this.domElement.innerHTML = `
      <div class="${styles.dcmsCentrale}">
        ${this.properties.showNavigation ? this._renderNavigation() : ''}
        ${this._renderHeader()}
        ${this._renderContent()}
        ${this._renderFooter()}
      </div>`;
  }

  private _renderHeader(): string {
    return `
      <div class="${styles.headerCentral}">
        <h1>${escape(this.properties.title || 'Division Cloud & Managed Services')}</h1>
        <h2>${escape(this.properties.subtitle || 'Portail de la DCMS')}</h2>
      </div>`;
  }

  private _renderNavigation(): string {
    return `
      <div class="${styles.navGrid}">
        <div class="${styles.navCard}">
          <h3>Offres de la DCMS</h3>
          <p>Présentation des offres de la Division Cloud and Managed Services</p>
          <a href="#" class="${styles.navLink}">Découvrir →</a>
        </div>
        <div class="${styles.navCard}">
          <h3>Base Documentaire</h3>
          <p>Répertoire des documents techniques et administratifs</p>
          <a href="#" class="${styles.navLink}">Accéder →</a>
        </div>
        <div class="${styles.navCard}">
          <h3>Processus DCMS</h3>
          <p>Vue détaillée des processus internes et leur interaction</p>
          <a href="#" class="${styles.navLink}">Consulter →</a>
        </div>
        <div class="${styles.navCard}">
          <h3>Organigramme</h3>
          <p>Structure organisationnelle de la division</p>
          <a href="#" class="${styles.navLink}">Voir →</a>
        </div>
        <div class="${styles.navCard}">
          <h3>Glossaire</h3>
          <p>Liste des termes et acronymes utilisés dans la division</p>
          <a href="#" class="${styles.navLink}">Consulter →</a>
        </div>
        <div class="${styles.navCard}">
          <h3>Formation</h3>
          <p>Accès aux programmes de formation et supports pédagogiques</p>
          <a href="#" class="${styles.navLink}">Accéder →</a>
        </div>
      </div>`;
  }

  private _renderContent(): string {
    return `
      <div class="${styles.sectionSobre}">
        <h2>Notre Mission</h2>
        <p>La Division Cloud & Managed Services de CHEOPS TECHNOLOGY accompagne les entreprises dans leur transformation digitale avec des solutions souveraines et sécurisées.</p>
        <ul class="${styles.listeSobre}">
          <li><a href="#">Infrastructure souveraine avec 5 datacenters en France</a></li>
          <li><a href="#">Solutions certifiées ISO 27001, ISO 20000, HDS</a></li>
          <li><a href="#">Support 24/7 basé en France</a></li>
          <li><a href="#">Expertise reconnue depuis plus de 30 ans</a></li>
        </ul>
        <a href="#" class="${styles.btnSobre}">En savoir plus</a>
      </div>`;
  }

  private _renderFooter(): string {
    return `
      <div class="${styles.footerSobre}">
        <p>© 2025 CHEOPS TECHNOLOGY - Division Cloud & Managed Services</p>
        <p><a href="#">Nous contacter</a></p>
      </div>`;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('title', {
                  label: strings.TitleFieldLabel
                }),
                PropertyPaneTextField('subtitle', {
                  label: strings.SubtitleFieldLabel
                }),
                PropertyPaneToggle('showNavigation', {
                  label: strings.ShowNavigationFieldLabel,
                  onText: 'Afficher',
                  offText: 'Masquer'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
