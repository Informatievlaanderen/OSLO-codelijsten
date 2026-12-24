export interface KboIdentificator {
  identificator: string
  toegekendDoor: 'https://data.vlaanderen.be/id/organisatie/OVO027341'
  toegekendOp?: string
}

export interface KboOprichting {
  datum: string
}

export interface KboStopzetting {
  datum: string
  redenStopzetting?: KboConcept
}

export interface KboDoorhaling {
  id: string
  reden: KboConcept
  type: KboConcept
  tijd?: KboPeriode
  wijzingsdatum?: string
}

export interface KboPeriode {
  van: string
  tot?: string
}

export interface KboActiviteit {
  uri: string
  label?: string
  code?: string
  versie?: string
}

export interface KboConcept {
  uri: string
  label: string
}

/** A text value carrying an optional BCP-47 language tag (e.g. "nl", "fr"). */
export interface KboLocalizedValue {
  value: string
  taalcode?: string
}

export interface KboVestiging {
  id: string
  uri: string
  naam?: string
  status?: KboConcept
  adres?: string
  postcode?: string
  gemeente?: string
  taalcode?: string
}

export interface KboVerwijstNaar {
  '@id': string
  '@type': 'BelgischAdres'
}

export interface KboFieldUris {
  type: string
  wettelijkeNaam: string
  voorkeursnaam: string
  alternatieveNaam: string
  rechtsvorm: string
  rechtstoestand: string
  activiteit: string
  identificator: string
  toegekendOp: string
  oprichting: string
  stopzetting: string
  parentOrganisatie: string
  status: string
  typeDoorhaling: string
  redenDoorhaling: string
  doorhalingTijd: string
  omvang: string
  vestigingen: string
}

export interface KboPlace {
  geometry: {
    wkt: string
    gml: string
    x: number
    y: string
  }
}

export interface KboContactPoint {
  id: string
  email?: string
  telephone?: string
  gsm?: string
  address?: {
    thoroughfare?: string
    postCode?: string
    municipality?: string
    country?: string
    taalcode?: string
  }
  place?: KboPlace
}

export interface KboOrganizationData {
  id: string
  uri: string
  types: string[]
  fieldUris: KboFieldUris
  organisatieType?: KboConcept
  organisatieStatus?: KboConcept
  wettelijkeNaam?: KboLocalizedValue
  voorkeursnaam?: KboLocalizedValue
  alternatieveNaam?: KboLocalizedValue[]
  identificator: KboIdentificator
  oprichting?: KboOprichting
  stopzetting?: KboStopzetting
  doorhaling?: KboDoorhaling[]
  rapportReferentie?: string
  rapportType?: KboConcept
  personeelsklasse?: KboConcept
  rechtsvorm?: KboConcept
  rechtstoestand?: KboConcept
  activiteiten?: KboActiviteit[]
  contactPoints?: KboContactPoint[]
  vestigingen?: KboVestiging[]
  parentOrganisatie?: never
  source: string
  verwijstNaar?: KboVerwijstNaar
}

export interface KBOBranchData {
  id: string
  uri: string
  types: string[]
  fieldUris: KboFieldUris
  wettelijkeNaam?: KboLocalizedValue
  voorkeursnaam?: KboLocalizedValue
  alternatieveNaam?: KboLocalizedValue[]
  identificator: KboIdentificator
  oprichting?: KboOprichting
  stopzetting?: KboStopzetting
  doorhaling?: KboDoorhaling[]
  rechtsvorm?: KboConcept
  rechtstoestand?: KboConcept
  activiteiten?: KboActiviteit[]
  contactPoints?: KboContactPoint[]
  parentOrganisatie?: string
  source: string
  personeelsklasse?: never
  organisatieType?: never
  rapportReferentie?: never
  rapportType?: never
  verwijstNaar?: KboVerwijstNaar
}
