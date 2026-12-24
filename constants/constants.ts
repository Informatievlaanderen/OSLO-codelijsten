export const ALL = 'All'
export const ITEMS_PER_PAGE = 20
export const FLANDERS_COLOR = '#FFED00'
export const EXTERNAL_COLOR = '#d62728'
export const BASEPATH = '/standaarden'
export const CODELIST_ROOT = 'https://data.vlaanderen.be/id/concept/Domein/'
export const ORGANISATIE_TYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/TypeOfEnterprise.ttl'
export const DOORHALINGS_TYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/Doorhalingstype/v1.ttl'
export const DOORHALINGS_REDEN_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/RedenDoorhaling/v1.ttl'
export const RECHTSPERSOONLIJKHEIDTYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/Rechtspersoonlijkheidtype/v1.ttl'
export const RECHTSTOESTANDTYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/Rechtstoestandtype/v1.ttl'
export const RECHTSVORMTYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/Rechtsvormtype/v1.ttl'
export const ORGANISATIESTATUS_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/OrganisatieStatus/v1.ttl'
export const STOPZETTINGTYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/StopzettingType/v1.ttl'
export const PERSONEELSKLASSE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/RSZ-Personeelsklasse/v1.ttl'
export const RAPPORTTYPE_TTL =
  'https://data.vlaanderen.be/id/conceptscheme/RapportType/v1.ttl'
export const BASISREGISTERS_API_BASE =
  'https://api.basisregisters.staging-vlaanderen.be/v3'

export const CONCEPT_SCHEME_QUERY = `
      PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
      PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
      PREFIX adms: <https://www.w3.org/ns/adms#>
      PREFIX dct: <http://purl.org/dc/terms/>

      SELECT ?scheme ?label ?definition ?status ?dataset WHERE {
        ?scheme a skos:ConceptScheme .
        OPTIONAL { ?scheme skos:prefLabel ?label . }
        OPTIONAL { ?scheme skos:definition ?definition . }
        OPTIONAL { ?scheme adms:status ?status . }
        OPTIONAL { ?scheme dct:isPartOf ?dataset . }
      }`

export const CONCEPT_QUERY = `
    PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
    PREFIX adms: <https://www.w3.org/ns/adms#>
    PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

    SELECT ?concept ?label ?definition ?notation ?status ?inScheme ?topConceptOf ?broader ?narrower WHERE {
      ?concept a skos:Concept .
      OPTIONAL { ?concept skos:prefLabel ?label . }
      OPTIONAL { ?concept skos:definition ?definition . }
      OPTIONAL { ?concept skos:notation ?notation . }
      OPTIONAL { ?concept adms:status ?status . }
      OPTIONAL { ?concept skos:inScheme ?inScheme . }
      OPTIONAL { ?concept skos:topConceptOf ?topConceptOf . }
      OPTIONAL { ?concept skos:broader ?broader . }
      OPTIONAL { ?concept skos:narrower ?narrower . }
    }
  `

export const LICENSE_QUERY = `
  PREFIX dct: <http://purl.org/dc/terms/>
  PREFIX cc: <https://creativecommons.org/ns#>
  PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
  PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
  PREFIX owl: <http://www.w3.org/2002/07/owl#>

  SELECT ?license ?title ?description ?type ?seeAlso ?requires ?versionInfo WHERE {
    ?license a dct:LicenseDocument .
    OPTIONAL { ?license dct:title ?title . }
    OPTIONAL { ?license dct:description ?description . }
    OPTIONAL { ?license dct:type ?type . }
    OPTIONAL { ?license rdfs:seeAlso ?seeAlso . }
    OPTIONAL { ?license cc:requires ?requires . }
    OPTIONAL { ?license owl:versionInfo ?versionInfo . }
  }
`

export const topConceptQuery = (schemeUri: string) => `
      PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
      PREFIX adms: <https://www.w3.org/ns/adms#>
      PREFIX dct: <http://purl.org/dc/terms/>

      SELECT DISTINCT ?concept ?label ?definition ?notation ?status WHERE {
        {
          ?concept skos:topConceptOf <${schemeUri}> .
        } UNION {
          ?concept dct:isPartOf <${schemeUri}> .
        } UNION {
          <${schemeUri}> dct:hasPart ?concept .
        }
        OPTIONAL { ?concept skos:prefLabel ?label . }
        OPTIONAL { ?concept skos:definition ?definition . }
        OPTIONAL { ?concept skos:notation ?notation . }
        OPTIONAL { ?concept adms:status ?status . }
      }
    `

export const relatedConceptsQuery = (
  conceptUri: string,
  relation: 'broader' | 'narrower',
) => `
      PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

      SELECT ?relatedConcept ?label ?definition ?notation WHERE {
        <${conceptUri}> skos:${relation} ?relatedConcept .
        OPTIONAL { ?relatedConcept skos:prefLabel ?label . }
        OPTIONAL { ?relatedConcept skos:definition ?definition . }
        OPTIONAL { ?relatedConcept skos:notation ?notation . }
      }
    `

export const schemeQuery = (schemeUri: string) => `
    PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

    SELECT ?label ?definition WHERE {
      <${schemeUri}> skos:prefLabel ?label .
      OPTIONAL { <${schemeUri}> skos:definition ?definition . }
    }
  `

export const CONCEPT_SCHEME_BY_ID_QUERY = (schemeId: string) => `
      PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
      PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
      PREFIX adms: <https://www.w3.org/ns/adms#>
      PREFIX dct: <http://purl.org/dc/terms/>

      SELECT ?scheme ?label ?definition ?status ?dataset WHERE {
        ?scheme a skos:ConceptScheme .
        FILTER(STR(?scheme) = "https://data.vlaanderen.be/id/conceptscheme/${schemeId}")
        OPTIONAL { ?scheme skos:prefLabel ?label . }
        OPTIONAL { ?scheme skos:definition ?definition . }
        OPTIONAL { ?scheme adms:status ?status . }
        OPTIONAL { ?scheme dct:isPartOf ?dataset . }
      }
      LIMIT 1`

export const ORGANIZATION_BY_ID_QUERY = (orgId: string) => `
  PREFIX dct: <http://purl.org/dc/terms/>
  PREFIX foaf: <http://xmlns.com/foaf/0.1/>
  PREFIX org: <http://www.w3.org/ns/org#>
  PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
  PREFIX adms: <http://www.w3.org/ns/adms#>
  PREFIX schema: <http://schema.org/>
  PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

  SELECT DISTINCT
    ?org ?identifier ?name ?altLabel ?description ?status ?issued ?valid ?homepage ?seeAlso
    ?identifierNode ?notation ?identifierCreator ?identifierSchemaAgency ?identifierIssued
    ?contactPoint ?isDefinedBy
  WHERE {
    ?org a org:Organization .
    {
      ?org dct:identifier "${orgId}" .
    }
    UNION
    {
      ?org adms:identifier ?identifierNodeMatch .
      ?identifierNodeMatch skos:notation "${orgId}" .
    }
    OPTIONAL { ?org dct:identifier ?identifier . }

    OPTIONAL { ?org skos:prefLabel ?name . }
    OPTIONAL { ?org foaf:name ?name . }
    OPTIONAL { ?org skos:altLabel ?altLabel . }
    OPTIONAL { ?org dct:description ?description . }
    OPTIONAL { ?org adms:status ?status . }
    OPTIONAL { ?org dct:issued ?issued . }
    OPTIONAL { ?org rdfs:seeAlso ?seeAlso . }
    OPTIONAL { ?org dct:valid ?valid . }
    OPTIONAL { ?org foaf:homepage ?homepage . }

    OPTIONAL {
      ?org adms:identifier ?identifierNode .
      OPTIONAL { ?identifierNode skos:notation ?notation . }
      OPTIONAL { ?identifierNode dct:creator ?identifierCreator . }
      OPTIONAL { ?identifierNode adms:schemaAgency ?identifierSchemaAgency . }
      OPTIONAL { ?identifierNode dct:issued ?identifierIssued . }
    }

    OPTIONAL { ?org schema:contactPoint ?contactPoint . }
    OPTIONAL { ?org rdfs:isDefinedBy ?isDefinedBy . }
  }
  LIMIT 1
`
export const KBO_ORGANIZATION_BY_ID_QUERY = (kboId: string) => `
  PREFIX dcterms: <http://purl.org/dc/terms/>
  PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
  PREFIX adms: <http://www.w3.org/ns/adms#>
  PREFIX schema: <https://schema.org/>
  PREFIX locn: <http://www.w3.org/ns/locn#>
  PREFIX reorg: <http://www.w3.org/ns/regorg#>
  PREFIX adres: <https://data.vlaanderen.be/ns/adres#>
  PREFIX org: <http://www.w3.org/ns/org#>
  PREFIX organisatie: <https://data.vlaanderen.be/ns/organisatie#>

  SELECT DISTINCT ?organization ?legalName ?rechtspersoonlijkheid ?rechtstoestand ?rechtsvorm ?contactType ?contactEmail ?contactTelephone ?addressThoroughfare ?addressPostCode ?addressMunicipality ?addressCountry ?registrationNotation ?registrationCreator ?registrationSchemaAgency ?registrationIssued ?site ?siteCreated ?siteRegNotation ?siteRegCreator ?siteRegSchemaAgency ?siteRegIssued ?issued
  WHERE {
    ?organization a reorg:RegisteredOrganization .
    {
      ?organization reorg:registration ?registration .
      ?registration skos:notation "${kboId}" .
    }
    UNION
    {
      FILTER(STRENDS(STR(?organization), "${kboId}"))
    }

    OPTIONAL { ?organization reorg:legalName ?legalName . }
    OPTIONAL { ?organization organisatie:rechtspersoonlijkheid ?rechtspersoonlijkheid . }
    OPTIONAL { ?organization organisatie:rechtstoestand ?rechtstoestand . }
    OPTIONAL { ?organization organisatie:rechtsvorm ?rechtsvorm . }
    OPTIONAL { ?organization dcterms:issued ?issued . }

    OPTIONAL {
      ?organization schema:contactinfo ?contactPoint .
      OPTIONAL { ?contactPoint dcterms:type ?contactType . }
      OPTIONAL { ?contactPoint schema:email ?contactEmail . }
      OPTIONAL { ?contactPoint schema:telephone ?contactTelephone . }
      OPTIONAL {
        ?contactPoint locn:address ?address .
        OPTIONAL { ?address locn:thoroughfare ?addressThoroughfare . }
        OPTIONAL { ?address locn:postCode ?addressPostCode . }
        OPTIONAL { ?address adres:Gemeentenaam ?addressMunicipality . }
        OPTIONAL { ?address adres:land ?addressCountry . }
      }
    }

    OPTIONAL {
      ?organization reorg:registration ?reg .
      OPTIONAL { ?reg skos:notation ?registrationNotation . }
      OPTIONAL { ?reg dcterms:creator ?registrationCreator . }
      OPTIONAL { ?reg adms:schemaAgency ?registrationSchemaAgency . }
      OPTIONAL { ?reg dcterms:issued ?registrationIssued . }
    }

    OPTIONAL {
      ?organization org:hasRegisteredSite ?site .
      OPTIONAL { ?site dcterms:created ?siteCreated . }
      OPTIONAL {
        ?site reorg:registration ?siteReg .
        OPTIONAL { ?siteReg skos:notation ?siteRegNotation . }
        OPTIONAL { ?siteReg dcterms:creator ?siteRegCreator . }
        OPTIONAL { ?siteReg adms:schemaAgency ?siteRegSchemaAgency . }
        OPTIONAL { ?siteReg dcterms:issued ?siteRegIssued . }
      }
    }
  }
`

export const KBO_BRANCH_BY_ID_QUERY = (slug: string) => `
  PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
  PREFIX dcterms: <http://purl.org/dc/terms/>
  PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
  PREFIX adms: <http://www.w3.org/ns/adms#>
  PREFIX org: <http://www.w3.org/ns/org#>
  PREFIX reorg: <http://www.w3.org/ns/regorg#>

  SELECT ?site ?type ?created ?regNotation ?regCreator ?regSchemaAgency ?regIssued WHERE {
    ?site a ?type .
    FILTER(CONTAINS(STR(?site), "${slug}"))
    OPTIONAL { ?site dcterms:created ?created . }
    OPTIONAL {
      ?site reorg:registration ?reg .
      OPTIONAL { ?reg skos:notation ?regNotation . }
      OPTIONAL { ?reg dcterms:creator ?regCreator . }
      OPTIONAL { ?reg adms:schemaAgency ?regSchemaAgency . }
      OPTIONAL { ?reg dcterms:issued ?regIssued . }
    }
  }
`

export const CONTACT_POINTS_QUERY = (orgUri: string) => `
  PREFIX schema: <http://schema.org/>
  PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

  SELECT ?contactPoint ?label ?email ?telephone ?faxNumber ?url WHERE {
    <${orgUri}> schema:contactPoint ?contactPoint .
    OPTIONAL { ?contactPoint rdfs:label ?label . }
    OPTIONAL { ?contactPoint schema:email ?email . }
    OPTIONAL { ?contactPoint schema:telephone ?telephone . }
    OPTIONAL { ?contactPoint schema:faxNumber ?faxNumber . }
    OPTIONAL { ?contactPoint schema:url ?url . }
  }
`

export const LICENSE_BY_ID_QUERY = (licenseId: string) => `
  PREFIX dct: <http://purl.org/dc/terms/>
  PREFIX cc: <https://creativecommons.org/ns#>
  PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
  PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
  PREFIX owl: <http://www.w3.org/2002/07/owl#>

  SELECT ?license ?title ?description ?type ?seeAlso ?requires ?versionInfo WHERE {
    ?license a dct:LicenseDocument .
    FILTER(CONTAINS(STR(?license), "${licenseId}"))
    OPTIONAL { ?license dct:title ?title . }
    OPTIONAL { ?license dct:description ?description . }
    OPTIONAL { ?license dct:type ?type . }
    OPTIONAL { ?license rdfs:seeAlso ?seeAlso . }
    OPTIONAL { ?license cc:requires ?requires . }
    OPTIONAL { ?license owl:versionInfo ?versionInfo . }
  }
`

export const statusLabelQuery = (statusUri: string): string => `
  PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

  SELECT ?label WHERE {
    <${statusUri}> skos:prefLabel ?label .
  }
  LIMIT 1
`

export const TTL = '.ttl'

export const SUPPORTED_FORMATS: { [key: string]: string } = {
  ttl: 'text/turtle',
  jsonld: 'application/ld+json',
  nt: 'application/n-triples',
}

export const SUPPORTED_EXTENSIONS = ['.ttl', '.jsonld', '.nt']

export const WG_STATUS_CODELIST: { [key: string]: string } = {
  ingebruik: 'In gebruik',
  uitgebruik: 'Uit gebruik',
  verwijderd: 'Verwijderd',
}
