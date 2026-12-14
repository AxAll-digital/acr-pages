function langField(enValue, ltValue, lang) {
  if (lang === 'lt' && ltValue && ltValue.trim() !== '') {
    return ltValue;
  }
  return enValue || '';
}

function conformanceLabel(raw, t) {
  const map = {
    'Supports':           t.supports,
    'Partially Supports': t.partiallySup,
    'Does Not Support':   t.doesNotSup,
    'Not Applicable':     t.notApplicable,
    'Not Evaluated':      t.notEvaluated,
  };
  return map[raw] || raw;
}

const clauseLabels = {
  en: {
    '4 - Functional Performance Statements (FPS)':              '4 - Functional Performance Statements (FPS)',
    '5 - Generic Requirements':                                 '5 - Generic Requirements',
    '6 - ICT with Two-Way Voice Communication':                 '6 - ICT with Two-Way Voice Communication',
    '7 - ICT with Video Capabilities':                         '7 - ICT with Video Capabilities',
    '8 - Hardware':                                             '8 - Hardware',
    '9 - Web':                                                  '9 - Web',
    '10 - Non-Web Documents':                                   '10 - Non-Web Documents',
    '11 - Software':                                            '11 - Software',
    '12 - Documentation and Support Services':                  '12 - Documentation and Support Services',
    '13 - ICT Providing Relay or Emergency Service Access':     '13 - ICT Providing Relay or Emergency Service Access',
    'Annex A':                                                  'Annex A',
    'Annex B':                                                  'Annex B',
    'Annex C':                                                  'Annex C',
  },
  lt: {
    '4 - Functional Performance Statements (FPS)':              '4 - Funkcinių charakteristikų aprašymai (FPS)',
    '5 - Generic Requirements':                                 '5 - Bendrieji reikalavimai',
    '6 - ICT with Two-Way Voice Communication':                 '6 - IRT su dvipusio balso ryšio priemonėmis',
    '7 - ICT with Video Capabilities':                         '7 - IRT, galinčios apdoroti ir rodyti vaizdo turinį',
    '8 - Hardware':                                             '8 - Aparatinė įranga',
    '9 - Web':                                                  '9 - Saitynas',
    '10 - Non-Web Documents':                                   '10 - Elektroniniai dokumentai',
    '11 - Software':                                            '11 - Programinė įranga',
    '12 - Documentation and Support Services':                  '12 - Dokumentacija ir pagalbos paslaugos',
    '13 - ICT Providing Relay or Emergency Service Access':     '13 - IRT, palaikančios ryšio tarpininkavimo ir skubiosios pagalbos paslaugas',
    'Annex A':                                                  'Priedas A',
    'Annex B':                                                  'Priedas B',
    'Annex C':                                                  'Priedas C',
  },
};

function clauseLabel(raw, lang) {
  return (clauseLabels[lang] && clauseLabels[lang][raw]) || raw;
}

const enRefTerms = {
  en: {},
  lt: {
    'Web':                           'Saitynas',
    'Non-web document':              'E. dokumentai',
    'Open Functionality Software':   'Atviros funkcijos programinė įranga',
    'Closed Software':               'Uždaros funkcijos programinė įranga',
    'Closed Functionality Software': 'Uždaros funkcijos programinė įranga',
    'Authoring Tool':                'Turinio kūrimo įrankis',
    'Product Docs':                  'Produkto dokumentacija',
    'Support Docs':                  'Pagalbos dokumentacija',
  },
};

function translateEnRef(text, lang) {
  if (!text || lang === 'en') return text;
  const terms = enRefTerms[lang] || {};
  return text.replace(/\(([^)]+)\)/g, (match, term) => {
    return terms[term] ? `(${terms[term]})` : match;
  });
}

function enRefLabel(lang) {
  return lang === 'lt' ? 'Taip pat taikoma EN 301 549 kriterijams:' : 'Also applies to EN 301 549 Criteria:';
}

const complianceLabels = {
  en: {
    'Fully Compliant':     'Compliant',
    'Partially Compliant': 'Partially compliant',
    'Non-Compliant':       'Non-compliant',
    'Does Not Comply':     'Non-compliant',
  },
  lt: {
    'Fully Compliant':     'Atitinka',
    'Partially Compliant': 'Iš dalies atitinka',
    'Non-Compliant':       'Neatitinka',
    'Does Not Comply':     'Neatitinka',
  },
};

function complianceLabel(raw, lang) {
  return (complianceLabels[lang] && complianceLabels[lang][raw]) || raw;
}

const directiveLabels = {
  en: {
    'Directive (EU) 2019/882 on the accessibility requirements for products and services (European Accessibility Act, EAA)':
      'Directive (EU) 2019/882 on the accessibility requirements for products and services (European Accessibility Act, EAA)',
    'Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies (Web Accessibility Directive, WAD)':
      'Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies (Web Accessibility Directive, WAD)',
  },
  lt: {
    'Directive (EU) 2019/882 on the accessibility requirements for products and services (European Accessibility Act, EAA)':
      'Direktyva (ES) 2019/882 dėl gaminių ir paslaugų prieinamumo reikalavimų (European Accessibility Act, EAA)',
    'Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies (Web Accessibility Directive, WAD)':
      'Direktyva (ES) 2016/2102 dėl viešojo sektoriaus institucijų interneto svetainių ir mobiliųjų programų prieinamumo (Web Accessibility Directive, WAD)',
  },
};

function directiveLabel(raw, lang) {
  return (directiveLabels[lang] && directiveLabels[lang][raw]) || raw;
}

const UI = {
  en: {

    pageTitle:              'Accessibility Conformance Report',
    statementTitle:         'Accessibility Statement',
    htmlLang:               'en',

    supports:               'Supports',
    partiallySup:           'Partially Supports',
    doesNotSup:             'Does Not Support',
    notApplicable:          'Not Applicable',
    notEvaluated:           'Not Evaluated',

    contactInfo:            'Contact Information',
    productDescription:     'Product Description',
    evaluators:             'Evaluators',
    leadEvaluator:          'Lead Evaluator',
    disabilityReviewer:     'Disability Reviewer',
    organisation:           'Organisation',
    disability:             'Disability',
    version:                'Version',
    learnMore:              'Learn more',

    reportSubtitle:         'Edition',
    vpatEditionNote:        'Based on VPAT® {version}',
    preparedBy:             'Prepared by',

    nameOfProduct:          'Name of Product/Version',
    reportDate:             'Report Date',
    notesLabel:             'Notes',
    scopeSection:           'Evaluation Scope',
    evaluationSection:      'Evaluation',
    evalMethodsUsed:        'Evaluation Methods Used',
    assistiveTech:          'Assistive Technologies Used',
    automatedTools:         'Automated Tools Used',
    methodology:            'Evaluation Methodology',
    tools:                  'Tools, Techniques and Other Details',
    coverage:               'Evaluation Coverage',
    applicableStandards:    'Applicable Standards/Guidelines',
    standardsIntro:         'This report covers the degree of conformance for the following accessibility standard/guidelines:',
    termsSection:           'Terms',
    termsIntro:             'The terms used in the Conformance Level information are defined as follows:',
    legalDisclaimer:        'Legal Disclaimer',
    legalDisclaimerDefault: '© {year} {company}. This report reflects the accessibility status of {product} as of the evaluation date indicated above, prepared in accordance with ITI {vpat} Edition. {company} cannot guarantee that information in this report will remain accurate following the date of publication. Any modification, update, or customisation to {product} may affect the accuracy or applicability of this report. This report is provided for informational purposes only.\n\nAxall UAB confirms that the evaluation results accurately reflect the condition of {product} as evaluated within the scope and on the date defined in this report. If {product} is modified after the evaluation date, or if this report is altered by any party other than Axall UAB, Axall UAB cannot be held responsible for the accuracy of the findings presented herein. It is recommended that this report be reviewed following any significant product changes, and at minimum annually.',

    thCriteria:             'Criteria',
    thConformance:          'Conformance Level',
    thRemarks:              'Remarks and Explanations',
    thStandard:             'Standard/Guideline',
    thIncluded:             'Included In Report',
    thLevel:                'Level',
    yesLabel:               'Yes',
    noLabel:                'No',

    termSupports:           'Supports',
    termSupportsDesc:       'The functionality of the product has at least one method that meets the criterion without known defects or meets with equivalent facilitation.',
    termPartiallySup:       'Partially Supports',
    termPartiallySupDesc:   'Some functionality of the product does not meet the criterion.',
    termDoesNotSup:         'Does Not Support',
    termDoesNotSupDesc:     'The majority of product functionality does not meet the criterion.',
    termNotApplicable:      'Not Applicable',
    termNotApplicableDesc:  'The criterion is not relevant to the product.',
    termNotEvaluated:       'Not Evaluated',
    termNotEvaluatedDesc:   'The product has not been evaluated against the criterion. This can be used only in WCAG 2.x Level AAA.',

    noteWcagSupports:       'Note: In WCAG tables, the conformance level is marked as "Supports" even when the product does not include content covered by the success criterion. This approach aligns with <a href="https://www.w3.org/TR/WCAG20/#conformance-reqs" target="_blank" rel="noopener">WCAG 2.0 Conformance Requirements</a>.',
    noteWcagVerified:       'Note: Criteria marked as "Supports" indicate that the product\'s conformance has been determined through evaluations using the <a href="#evaluation">testing methods described above</a>.',
    noteEnNotApplicable:    'Note: In EN 301 549 tables, "Not Applicable" is used in cases where a specific function related to the criterion is not part of the product. For example, if the product is Web, all criteria from Chapter 8: Hardware of EN 301 549 will be marked as "Not Applicable." This aligns with the <a href="https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf" target="_blank" rel="noopener">EN 301 549 Conformance Requirements</a>.',

    wcagReport:             'WCAG 2.x Report',
    wcagReportIntro:        'Tables 1 and 2 document conformance with the following criteria from EN 301 549:',
    wcagReportClauses:      '<li>Clause 9 — Web</li><li>Clauses 10.1–10.4 of Clause 10 — Non-web documents</li><li>Clauses 11.1–11.4 and 11.8.2 of Clause 11 — Software</li><li>Clauses 12.1.2 and 12.2.4 of Clause 12 — Documentation and support services</li>',
    wcagReportNote:         'Note: When reporting on conformance with the WCAG 2.x Success Criteria, they are scoped for full pages, complete processes, and accessibility-supported ways of using technology as documented in the <a href="https://www.w3.org/TR/WCAG20/#conformance-reqs" target="_blank" rel="noopener">WCAG 2.0 Conformance Requirements</a>.',
    tableLevelA:            'Table 1: Success Criteria, Level A',
    tableLevelAA:           'Table 2: Success Criteria, Level AA',

    enReport:               'EN 301 549 Report',
    enClauseLabel:          'Clause',
    accessibilityEvaluatedBy: 'Accessibility evaluated by',
    noteLabel:              'Note',
    notesLabel:             'Notes',
    headingCellLabel:       'Heading cell – no response required',
    seeInformationIn:       'See information in',
    seeThrough:             'through',
    seeLabel:               'See',
    seeWcagSection:         'see WCAG 2.x section',
    seeWcagSectionAbove:    'See WCAG 2.x section above.',
    clause4Note:            "Not Applicable. This chapter is informative and does not contain requirements requiring testing. Each aspect of the product's functionality under evaluation is described in detail within the technical requirements tables.",

    evalIntroWithScope:     'This conformance report is based on the results of an accessibility evaluation conducted by {specialist}, which included a sample of {count} {word}. These {word} were selected by AxAll UAB as representative of the overall accessibility and functionality of the {title}. The {word} are listed below in the section "{section}".',
    evalIntroNoScope:       'This conformance report is based on the results of an accessibility evaluation conducted by {specialist}.',

    backToStatement:        'Back to Accessibility Statement',
    viewFullReport:         'View Full Conformance Report',

    introAppliesTo:         'This accessibility statement applies to the following digital services:',
    introWebsite:           'Website',
    introApp:               'Mobile application',
    introDocs:              'Non-Web Documents: published electronic documents',
    introReferredAs:        'further referred to as',
    introCollective:        'the digital services',
    introProvidedBy:        'These services are provided by',

    usageHeading:           'How you should be able to use these digital services',
    usageP1:                'We strive to make our digital services inclusive and easy to use for people of all abilities and disabilities.',
    usageP2:                'While the digital services are designed to be user-friendly in their default state, many users may benefit from customizing their computer, tablet, or smartphone settings. Customizations might include having content read aloud, changing the color scheme, or enlarging the font size.',
    usageP3Own:             'If these features would enhance your experience, see our <a href="{url}" target="_blank" rel="noopener">guidance on adjusting appearance</a>. It explains how to change settings on your device and browser.',
    usageP3W3C:             'If these features would enhance your experience, see the W3C guidance on <a href="https://www.w3.org/WAI/users/browsing/" target="_blank" rel="noopener">customizing your computer and browser</a> (external site).',
    usageP4:                'If you have difficulty adapting the digital services to your needs, please <a href="#feedback-heading">contact us for assistance</a>.',

    limitationsHeading:     'Limitations of these digital services\' accessibility',
    knownLimitations:       'Known Limitations',
    plannedFix:             'Planned Fix Timeline',
    acrLinkCompliant:       'For details on the evaluation scope and testing methods used, see the <a href="acr">Accessibility Conformance Report</a>.',
    acrLinkNonCompliant:    'We are actively working to address these issues. For a complete list of known issues and their status, see the <a href="acr">Accessibility Conformance Report</a>.',

    feedbackHeading:        'Feedback and Contact',
    feedbackIntro:          'If you encounter any accessibility issues or difficulties, please let us know via:',
    feedbackNote:           'To help us address your issue, please include the details recommended in <a href="https://www.w3.org/WAI/users/inaccessible" target="_blank" rel="noopener">"Contacting Organizations about Inaccessible Websites" (external site)</a>. We welcome all constructive feedback and will carefully review accessibility and usability issues.',

    technicalHeading:       'Technical information on accessibility',
    technicalCommitmentShort: 'is committed to making its digital services accessible.',
    legalBasisLabel:        'Legal basis.',
    evaluatorDefault:       'An accessibility specialist',
    complianceTpl:          '{who} audited the digital services against {std} (which includes {wcag}){period} and {outcome}.',
    complianceTplSimple:    '{who} audited the digital services against {std}{period} and {outcome}.',
    compliancePeriod:       ' in {period}',
    complianceDate:         ' on {period}',
    complianceEnLabel:      'EN 301 549 v.3.2.1 technical standard (PDF file)',
    complianceWcagLabel:    'Web Content Accessibility Guidelines (WCAG) 2.1 Level AA (external site)',
    outcomeFully:           'found no non-conformities',
    outcomePartially:       'found some non-conformities',
    outcomeNot:             'found non-conformities',
    technicalCommitment:    'is committed to making its digital products accessible, in accordance with',
    complianceStatus:       'Compliance Status',
    complianceSubheading:   'Compliance status',
    complianceNote:         'Compliance status is based on the results of an accessibility conformance evaluation. Detailed information about the evaluation, including its scope, methods, and findings, is available in the <a href="acr">Accessibility Conformance Report</a>.',

    preparationHeading:     'Preparation of this statement',
    preparedOn:             'This accessibility statement was prepared on',
    lastReviewedOn:         'and last reviewed on',
    testingPeriod:          'Testing Period',
    testedIn:               'The digital service was tested in',
    testedAgainst:          'against',
    testedSample:           'The evaluation included a representative sample of user flows and content.',

    statementDate:          'Statement Date',
    lastReviewed:           'Last Reviewed',
    feedbackFormLink:       'Send accessibility feedback',
    emailLabel:             'Email',
    feedbackSensitive:      'Please avoid sharing sensitive details in the form, such as personal financial information, health-related details, or any other sensitive topics.',
    feedbackTime:           'Feedback Response Time',

    issuanceHeading:        'Official issuance and approval',
    issuedBy:               'Issued by',

    certHeading:            'Accessibility certification',
    certBody:               'The digital service is listed in the Accessibility Registry by Axall.',
    certIdLabel:            'Certificate ID',
    certRegistryLink:       'Visit the Accessibility Registry for more information.',
    registryUrl:            'Accessibility Registry',

    viewFullAcr:            'View the full Accessibility Conformance Report →',
    enforcementHeading:     'Enforcement',

  },

  lt: {

    pageTitle:              'Prieinamumo atitikties ataskaita',
    statementTitle:         'Atitikties paraiška dėl prieinamumo',
    htmlLang:               'lt',

    supports:               'Palaiko',
    partiallySup:           'Iš dalies palaiko',
    doesNotSup:             'Nepalaiko',
    notApplicable:          'Netaikoma',
    notEvaluated:           'Nevertinta',

    contactInfo:            'Kontaktinė informacija',
    productDescription:     'Produkto aprašymas',
    evaluators:             'Vertintojai',
    leadEvaluator:          'Pagrindinis vertintojas',
    disabilityReviewer:     'Neįgalumo ekspertas',
    organisation:           'Organizacija',
    disability:             'Negalia',
    version:                'Versija',
    learnMore:              'Sužinoti daugiau',

    reportSubtitle:         'leidimas',
    vpatEditionNote:        'Parengta pagal VPAT® {version}',
    preparedBy:             'Parengė',

    nameOfProduct:          'Produkto pavadinimas / versija',
    reportDate:             'Ataskaitos data',
    notesLabel:             'Pastabos',
    scopeSection:           'Vertinimo imtis',
    evaluationSection:      'Vertinimas',
    evalMethodsUsed:        'Taikyti vertinimo metodai',
    assistiveTech:          'Testavimas pagalbinėmis technologijomis',
    automatedTools:         'Testavimas automatizuotais įrankiais',
    methodology:            'Vertinimo metodologija',
    tools:                  'Priemonės, metodai ir kita informacija',
    coverage:               'Vertinimo apimtis',
    applicableStandards:    'Taikomi standartai ir gairės',
    standardsIntro:         'Ši ataskaita apima šių prieinamumo standartų ir (arba) gairių atitikties laipsnį:',
    termsSection:           'Sąvokos',
    termsIntro:             'Skiltyje „Atitikties lygis" vartojamos sąvokos apibrėžiamos taip:',
    legalDisclaimer:        'Atsakomybės ribojimas',
    legalDisclaimerDefault: '© {year} {company}. Ši ataskaita atspindi {product} prieinamumo būklę aukščiau nurodytos vertinimo datos duomenimis ir parengta vadovaujantis ITI {vpat} Edition kriterijais. {company} negali garantuoti, kad šioje ataskaitoje pateikta informacija išliks tiksli po jos paskelbimo datos. Bet kokie {product} pakeitimai, atnaujinimai ar pritaikymai gali turėti įtakos šios ataskaitos tikslumui ar taikomumui. Ši ataskaita pateikiama tik informaciniais tikslais.\n\n„Axall" UAB patvirtina, kad šioje ataskaitoje pateikti vertinimo rezultatai tiksliai atspindi {product} būklę, nustatytą šioje ataskaitoje apibrėžtos apimties ribose ir vertinimo datą. Jei {product} bus pakeistas po vertinimo datos arba jei šią ataskaitą pakeis bet kuri kita šalis, o ne „Axall" UAB, „Axall" UAB negalės būti laikoma atsakinga už pateiktų rezultatų tikslumą. Rekomenduojama peržiūrėti šią ataskaitą po bet kokių reikšmingų produkto pakeitimų, bet ne rečiau kaip kartą per metus.',

    thCriteria:             'Kriterijai',
    thConformance:          'Atitikties lygis',
    thRemarks:              'Pastabos ir paaiškinimai',
    thStandard:             'Standartas / gairės',
    thIncluded:             'Įtraukta į ataskaitą',
    thLevel:                'Lygis',
    yesLabel:               'Taip',
    noLabel:                'Ne',

    termSupports:           'Palaiko',
    termSupportsDesc:       'Produkto funkcionalumas turi bent vieną metodą, kuris atitinka kriterijų be žinomų trūkumų arba atitinka su lygiaverčiu palengvinimu.',
    termPartiallySup:       'Iš dalies palaiko',
    termPartiallySupDesc:   'Kai kurios produkto funkcijos neatitinka kriterijaus.',
    termDoesNotSup:         'Nepalaiko',
    termDoesNotSupDesc:     'Dauguma produkto funkcijų neatitinka kriterijaus.',
    termNotApplicable:      'Netaikoma',
    termNotApplicableDesc:  'Kriterijus produktui nėra taikomas.',
    termNotEvaluated:       'Nevertinta',
    termNotEvaluatedDesc:   'Produktas nebuvo įvertintas pagal šį kriterijų. Šią reikšmę galima naudoti tik WCAG AAA lygio kriterijams.',

    noteWcagSupports:       'Pastaba: WCAG lentelėse atitikties lygis žymimas kaip „Palaiko" net ir tada, kai produkte nėra turinio, kuriam būtų taikomas sėkmės kriterijus. Tai atitinka <a href="https://www.w3.org/TR/WCAG20/#conformance-reqs" target="_blank" rel="noopener">WCAG 2.0 atitikties sampratos reikalavimus</a>.',
    noteWcagVerified:       'Pastaba: Kriterijai, pažymėti kaip „Palaiko", nurodo, kad produktas palaiko atitinkamą kriterijų, remiantis <a href="#evaluation">aukščiau aprašytais vertinimo imtimi ir metodais</a>.',
    noteEnNotApplicable:    'Pastaba: EN 301 549 lentelėse „Netaikoma" žymima tais atvejais, kai konkreti funkcija, kuriai taikomas kriterijus, nėra produkto dalis. Pavyzdžiui, jei produktas yra Saitynas (Web), EN 301 549 skyrius 8. Techninė įranga bus pažymėtas „Netaikoma". Tai atitinka <a href="https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf" target="_blank" rel="noopener">EN 301 549 atitikties sampratos reikalavimus</a>.',

    wcagReport:             'WCAG 2.x ataskaita',
    wcagReportIntro:        '1 ir 2 lentelėse dokumentuojama atitiktis šiems EN 301 549 skyriams:',
    wcagReportClauses:      '<li>9 skyrius — Saitynas (Web)</li><li>10 skyriaus 10.1–10.4 punktai — Elektroniniai dokumentai (Non-Web Documents)</li><li>11 skyriaus 11.1–11.4 ir 11.8.2 punktai — Programinė įranga (Software)</li><li>12 skyriaus 12.1.2 ir 12.2.4 punktai — Dokumentacija ir pagalbos paslaugos (Documentation and Support Services)</li>',
    wcagReportNote:         'Pastaba: teikiant ataskaitas apie atitiktį WCAG 2.x sėkmės kriterijams (Success Criteria), atsižvelgiama į visus puslapius, išbaigtus procesus ir prieinamumą palaikančius technologijų naudojimo būdus, kaip nurodyta <a href="https://www.w3.org/TR/WCAG20/#conformance-reqs" target="_blank" rel="noopener">WCAG 2.0 atitikties reikalavimuose</a>.',
    tableLevelA:            '1 lentelė: Sėkmės kriterijai, A lygis',
    tableLevelAA:           '2 lentelė: Sėkmės kriterijai, AA lygis',

    enReport:               'EN 301 549 ataskaita',
    enClauseLabel:          'Skyrius',
    accessibilityEvaluatedBy: 'Prieinamumą įvertino',
    noteLabel:              'Pastaba',
    notesLabel:             'Pastabos',
    headingCellLabel:       'Antraštės eilutė – atsakymo nereikia',
    seeInformationIn:       'Žr. informaciją punktuose: nuo',
    seeThrough:             'iki',
    seeLabel:               'Žr. punktus: nuo',
    seeWcagSection:         'žr. WCAG 2.x skyrių',
    seeWcagSectionAbove:    'Žr. WCAG 2.x skyrių aukščiau.',
    clause4Note:            'Netaikoma. Šis skyrius yra informacinis ir jame nėra reikalavimų, kurių laikymasis turi būti tikrinamas. Kiekvienas vertinamo produkto funkcionalumo aspektas aprašytas techninių reikalavimų lentelėse.',

    evalIntroWithScope:     'Ši atitikties ataskaita parengta remiantis „AxAll“ UAB atlikto prieinamumo vertinimo rezultatais. Vertinimas apėmė {count} {word} reprezentatyvią imtį, atspindinčią bendrą {title} prieinamumą ir funkcionalumą. Vertintų {word} sąrašas pateiktas skyriuje „{section}“',
    evalIntroNoScope:       'Ši atitikties ataskaita parengta remiantis „AxAll“ UAB atlikto prieinamumo vertinimo rezultatais.',

    backToStatement:        'Grįžti į pareiškimą dėl prieinamumo',
    viewFullReport:         'Peržiūrėti visą atitikties ataskaitą',

    introAppliesTo:         'Ši atitikties paraiška dėl prieinamumo (toliau – Atitikties paraiška) taikoma šioms skaitmeninėms paslaugoms:',
    introWebsite:           'Interneto svetainė',
    introApp:               'Mobilioji programėlė',
    introDocs:              'Dokumentai: publikuojami elektroniniai dokumentai',
    introReferredAs:        'toliau',
    introCollective:        'skaitmeninės paslaugos',
    introProvidedBy:        'Paslaugas teikia',

    usageHeading:           'Kaip turėtumėte galėti naudotis šiomis skaitmeninėmis paslaugomis',
    usageP1:                'Siekiame, kad mūsų skaitmeninės paslaugos būtų įtraukios ir lengvai naudojamos visų gebėjimų ir negalių turintiems žmonėms.',
    usageP2:                'Nors skaitmeninės paslaugos sukurtos taip, kad būtų patogios naudoti numatytąja būsena, daugeliui naudotojų gali būti naudinga pritaikyti kompiuterio, planšetės ar išmaniojo telefono nustatymus. Pritaikymas gali apimti turinio skaitymą garsiai, spalvų schemos keitimą ar šrifto didinimą.',
    usageP3Own:             'Jei šios funkcijos pagerintų jūsų patirtį, žr. mūsų <a href="{url}" target="_blank" rel="noopener">nurodymus, kaip pritaikyti išvaizdą</a>. Juose paaiškinta, kaip pakeisti įrenginio ir naršyklės nustatymus.',
    usageP3W3C:             'Jei šios funkcijos pagerintų jūsų patirtį, žr. W3C nurodymus apie <a href="https://www.w3.org/WAI/users/browsing/" target="_blank" rel="noopener">kompiuterio ir naršyklės pritaikymą</a> (išorinė nuoroda, tekstas anglų kalba).',
    usageP4:                'Jei kyla sunkumų pritaikant skaitmenines paslaugas prie savo poreikių, <a href="#feedback-heading">susisiekite su mumis</a>.',

    limitationsHeading:     'Šių skaitmeninių paslaugų prieinamumo apribojimai',
    knownLimitations:       'Žinomi apribojimai',
    plannedFix:             'Planuojamo taisymo grafikas',
    acrLinkCompliant:       'Išsamią informaciją apie vertinimo apimtį ir naudotus testavimo metodus rasite <a href="acr">Prieinamumo atitikties ataskaitoje</a>.',
    acrLinkNonCompliant:    'Aktyviai dirbame, kad ištaisytume šias problemas. Išsamų žinomų problemų ir jų būsenos sąrašą rasite <a href="acr">Prieinamumo atitikties ataskaitoje</a>.',

    feedbackHeading:        'Grįžtamasis ryšys ir kontaktai',
    feedbackIntro:          'Jei susidūrėte su prieinamumo kliūtimis, praneškite mums šiais būdais:',
    feedbackNote:           'Kad galėtume greitai išspręsti jūsų problemą, prašome kartu su užklausa pateikti informaciją, rekomenduojamą skiltyje <a href="https://www.w3.org/WAI/users/inaccessible" target="_blank" rel="noopener">„Susisiekimas su organizacijomis dėl neprieinamų svetainių" (išorinė nuoroda, tekstas anglų kalba)</a>. Vertiname ir kruopščiai peržiūrime visus konstruktyvius atsiliepimus apie prieinamumą bei tinkamumą naudoti.',

    technicalHeading:       'Techninė informacija apie prieinamumą',
    technicalCommitmentShort: 'yra įsipareigojusi užtikrinti savo skaitmeninių paslaugų prieinamumą.',
    legalBasisLabel:        'Teisinis pagrindas.',
    evaluatorDefault:       'Prieinamumo specialistas',
    complianceTpl:          '{who} atliko skaitmeninių paslaugų vertinimą pagal {std} (apima {wcag}).{period} {outcome}.',
    complianceTplSimple:    '{who} atliko skaitmeninių paslaugų vertinimą pagal {std}.{period} {outcome}.',
    compliancePeriod:       ' Testavimo laikotarpis: {period}.',
    complianceDate:         ' Vertinimo data: {period}.',
    complianceEnLabel:      'EN 301 549 v.3.2.1 techninis standartas (PDF failas)',
    complianceWcagLabel:    'Saityno turinio prieinamumo gairės (WCAG) 2.1, AA lygis (išorinė nuoroda, tekstas anglų kalba)',
    outcomeFully:           'Neatitikčių nenustatyta',
    outcomePartially:       'Nustatytos kai kurios neatitiktys',
    outcomeNot:             'Nustatytos neatitiktys',
    technicalCommitment:    'yra įsipareigojusi užtikrinti savo skaitmeninių produktų prieinamumą remiantis',
    complianceStatus:       'Atitikties lygis',
    complianceSubheading:   'Atitikties lygis',
    complianceNote:         'Atitikties lygis grindžiamas skaitmeninio prieinamumo atitikties vertinimo rezultatais. Išsamią informaciją apie vertinimą, įskaitant jo išvadas, apimtį ir metodus, rasite <a href="acr">Prieinamumo atitikties ataskaitoje</a>.',

    preparationHeading:     'Atitikties paraiškos rengimas',
    preparedOn:             'Ši atitikties paraiška buvo parengta',
    lastReviewedOn:         'o paskutinį kartą peržiūrėta',
    testingPeriod:          'Testavimo laikotarpis',
    testedIn:               'Skaitmeninė paslauga buvo testuota',
    testedAgainst:          'pagal',
    testedSample:           'Vertinimo metu buvo nagrinėjama reprezentatyvi naudotojų srautų ir turinio imtis.',

    statementDate:          'Pareiškimo data',
    lastReviewed:           'Paskutinė peržiūra',
    feedbackFormLink:       'Pateikti prieinamumo atsiliepimą',
    emailLabel:             'El. paštas',
    feedbackSensitive:      'Prašome formoje nenurodyti jautrios informacijos, pvz., asmeninės finansinės informacijos, su sveikata susijusių duomenų ar kitų jautrių temų.',
    feedbackTime:           'Grįžtamojo ryšio atsakymo laikas',

    issuanceHeading:        'Oficialus išleidimas ir patvirtinimas',
    issuedBy:               'Išdavė',

    certHeading:            'Prieinamumo registracija',
    certBody:               'Skaitmeninė paslauga yra įtraukta į AxAll prieinamumo registrą.',
    certIdLabel:            'Pažymėjimo ID',
    certRegistryLink:       'Daugiau informacijos rasite prieinamumo registro puslapyje.',
    registryUrl:            'Prieinamumo registras',

    viewFullAcr:            'Peržiūrėti visą prieinamumo atitikties ataskaitą →',
    enforcementHeading:     'Vykdymo užtikrinimas',

  },
};

function initLang(lang) {
  const safeLang = (lang === 'lt') ? 'lt' : 'en';
  document.documentElement.lang = safeLang;
  return UI[safeLang];
}
