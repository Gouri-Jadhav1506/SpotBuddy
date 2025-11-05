export enum PlaceCategory {
  RESTAURANT = 'RESTAURANT',
  HOTEL = 'HOTEL',
  FUEL = 'FUEL',
  ATM = 'ATM',
  SCHOOL = 'SCHOOL',
  COLLEGE = 'COLLEGE',
  PARK = 'PARK',
  TEMPLE = 'TEMPLE',
  SHOP = 'SHOP',
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ReviewSnippet {
  uri: string;
  text: string;
}

export interface PlaceAnswerSource {
  reviewSnippets: ReviewSnippet[];
}

export interface GroundingChunk {
  maps: {
    uri: string;
    title: string;
    placeAnswerSources?: PlaceAnswerSource[];
  };
}