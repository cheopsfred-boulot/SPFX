import { Version } from '@microsoft/sp-core-library';
import {
  BaseClientSideWebPart,
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown,
  IPropertyPaneDropdownOption
} from '@microsoft/sp-webpart-base';
import { escape } from '@microsoft/sp-lodash-subset';

import styles from './OffresWebPart.module.scss';
import * as strings from 'OffresWebPartStrings';

export interface IOffresWebPartProps {
  title: string;
  subtitle: string;
  displayMode: string;
}

export default class OffresWebPart extends BaseClientSideWebPart<IOffresWebPartProps> {

  public render(): void {
    const mode = this.properties.displayMode || 'full';

    this.domElement.innerHTML = `
      <div class="${styles.offres}">
        ${this._renderHeader()}
        ${mode === 'full' || mode === 'cards' ? this._renderOffresGrid() : ''}
        ${mode === 'full' || mode === 'gammes' ? this._renderGammes() : ''}
        ${mode === 'full' ? this._renderPromo() : ''}
        ${this._renderFooter()}
      </div>`;
  }

  private _renderHeader(): string {
    return `
      <div class="${styles.headerColore}">
        <h1>${escape(this.properties.title || 'Portefeuille des Offres DCMS')}</h1>
        <h2>${escape(this.properties.subtitle || 'Solutions Cloud & Managed Services')}</h2>
      </div>`;
  }

  private _renderOffresGrid(): string {
    const offres = [
      { name: 'iCod VM', desc: 'Cloud privé managé VMware vSphere', badge: 'PHARE', url: '#' },
      { name: 'iCod X', desc: 'Serveur physique dédié managé', badge: '', url: '#' },
      { name: 'iCod 400', desc: 'Infrastructure IBM Power Systems', badge: '', url: '#' },
      { name: 'iCod Backup', desc: 'Sauvegarde managée externalisée', badge: '', url: '#' },
      { name: 'iCod RCO', desc: 'Reprise et continuité opérationnelle', badge: '', url: '#' },
      { name: 'iCod Private AI', desc: 'Intelligence artificielle privée', badge: 'NEW', url: '#' },
      { name: 'Hyper IaaS', desc: 'Infrastructure as a Service', badge: '', url: '#' },
      { name: 'Hyper Backup', desc: 'Sauvegarde cloud haute performance', badge: '', url: '#' },
      { name: 'MailInFrance', desc: 'Messagerie souveraine et sécurisée', badge: '', url: '#' }
    ];

    let html = `<div class="${styles.gridDynamique}">`;

    offres.forEach(offre => {
      const badge = offre.badge ? `<span class="${styles.badge}">${offre.badge}</span>` : '';
      html += `
        <div class="${styles.cardDynamique}">
          <h3>${escape(offre.name)} ${badge}</h3>
          <p>${escape(offre.desc)}</p>
          <a href="${offre.url}" class="${styles.cardLink}">Découvrir l'offre →</a>
        </div>`;
    });

    html += `</div>`;
    return html;
  }

  private _renderGammes(): string {
    return `
      <div class="${styles.sectionAlternee}">
        <h2>Gamme iCod</h2>
        <ul class="${styles.listeInteractive}">
          <li><a href="#">iCod VM - Cloud privé VMware</a></li>
          <li><a href="#">iCod X - Serveur physique dédié</a></li>
          <li><a href="#">iCod 400 - IBM Power Systems</a></li>
          <li><a href="#">iCod Backup - Sauvegarde managée</a></li>
          <li><a href="#">iCod RCO - Reprise et continuité</a></li>
          <li><a href="#">iCod HealthCare - Solution HDS</a></li>
          <li><a href="#">iCod Private AI - IA souveraine</a></li>
        </ul>
      </div>
      <div class="${styles.sectionAlternee}">
        <h2>Gamme Hyper X</h2>
        <ul class="${styles.listeInteractive}">
          <li><a href="#">Hyper IaaS - Infrastructure as a Service</a></li>
          <li><a href="#">Hyper Backup - Sauvegarde cloud</a></li>
          <li><a href="#">Hyper Kub - Kubernetes managé</a></li>
          <li><a href="#">Hyper Storage - Stockage objet</a></li>
        </ul>
      </div>`;
  }

  private _renderPromo(): string {
    return `
      <div class="${styles.promoBox}">
        <h3>Offre de lancement : iCod Private AI</h3>
        <p>Contactez-nous dès maintenant pour bénéficier d'un POC gratuit et découvrir les possibilités de l'IA souveraine !</p>
        <a href="#" class="${styles.btnDynamique}">NOUS CONTACTER</a>
      </div>`;
  }

  private _renderFooter(): string {
    return `
      <div class="${styles.footerColore}">
        <p>© 2025 CHEOPS TECHNOLOGY - Division Cloud & Managed Services</p>
        <p><a href="#">Découvrir toutes nos offres</a> | <a href="#">Nous contacter</a></p>
      </div>`;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    const displayModeOptions: IPropertyPaneDropdownOption[] = [
      { key: 'full', text: 'Complet (tout afficher)' },
      { key: 'cards', text: 'Cartes uniquement' },
      { key: 'gammes', text: 'Gammes uniquement' }
    ];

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
                PropertyPaneDropdown('displayMode', {
                  label: strings.DisplayModeFieldLabel,
                  options: displayModeOptions
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
