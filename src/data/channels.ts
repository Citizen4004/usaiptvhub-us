export interface ChannelGroup {
  id: string;
  region: 'USA' | 'Canada' | 'UK' | 'Sports' | 'Entertainment' | 'International';
  name: string;
  channels: string[];
}

export const CHANNEL_GROUPS: ChannelGroup[] = [
  {
    id: 'usa-locals',
    region: 'USA',
    name: 'US Broadcast & Local Affiliates',
    channels: [
      'ABC East HD', 'ABC West HD', 'CBS East HD', 'CBS West HD',
      'NBC East HD', 'NBC West HD', 'FOX East HD', 'FOX West HD',
      'The CW HD', 'PBS National HD', 'MyNetworkTV HD', 'Telemundo HD',
      'Univision HD', 'CBS News Local', 'ABC News Live', 'NBC News NOW',
      'FOX Local NY', 'ABC7 Los Angeles', 'NBC Chicago', 'CBS Miami',
      'FOX 5 Atlanta', 'CBS Dallas', 'NBC Bay Area', 'ABC13 Houston',
    ],
  },
  {
    id: 'usa-news',
    region: 'USA',
    name: 'US News & Business Networks',
    channels: [
      'CNN HD', 'MSNBC HD', 'Fox News HD', 'Fox Business HD',
      'CNBC HD', 'Bloomberg TV HD', 'Newsmax HD', 'C-SPAN 1',
      'C-SPAN 2', 'HLN HD', 'Weather Channel HD', 'AccuWeather HD',
      'NewsNation HD', 'Scripps News HD', 'CBSN', 'Yahoo Finance Live',
      'CNBC World', 'BBC News North America',
    ],
  },
  {
    id: 'usa-sports',
    region: 'Sports',
    name: 'US Sports, Leagues & PPV Events',
    channels: [
      'ESPN HD', 'ESPN2 HD', 'ESPNU HD', 'ESPN News HD',
      'FS1 HD', 'FS2 HD', 'NFL Network HD', 'NFL RedZone HD',
      'NBA TV HD', 'MLB Network HD', 'NHL Network HD', 'Golf Channel HD',
      'CBS Sports Network HD', 'TBS Sports HD', 'TNT Sports HD', 'SEC Network HD',
      'Big Ten Network HD', 'ACC Network HD', 'Tennis Channel HD', 'beIN Sports USA',
      'TUDN USA HD', 'YES Network HD', 'NESN HD', 'MSG Network HD',
    ],
  },
  {
    id: 'usa-entertainment',
    region: 'Entertainment',
    name: 'Movies, Drama & Lifestyle',
    channels: [
      'HBO East HD', 'HBO West HD', 'HBO2 HD', 'HBO Signature HD',
      'Showtime East HD', 'Showtime West HD', 'Starz HD', 'Starz Encore HD',
      'Cinemax HD', 'AMC HD', 'FX HD', 'FXX HD',
      'TNT HD', 'TBS HD', 'USA Network HD', 'Bravo HD',
      'HGTV HD', 'Food Network HD', 'TLC HD', 'Discovery Channel HD',
      'History Channel HD', 'A&E HD', 'Paramount Network HD', 'Syfy HD',
      'Comedy Central HD', 'Hallmark Channel HD', 'Lifetime HD', 'TCM HD',
    ],
  },
  {
    id: 'kids-family',
    region: 'Entertainment',
    name: 'Kids, Family & Documentary',
    channels: [
      'Disney Channel HD', 'Disney Junior HD', 'Disney XD HD', 'Nickelodeon HD',
      'Nick Jr HD', 'Nicktoons HD', 'Cartoon Network HD', 'Boomerang HD',
      'PBS Kids HD', 'National Geographic HD', 'Nat Geo Wild HD', 'Animal Planet HD',
      'Science Channel HD', 'Smithsonian Channel HD', 'Discovery Family HD',
    ],
  },
  {
    id: 'canada-channels',
    region: 'Canada',
    name: 'Canada General & Sports',
    channels: [
      'CBC Toronto HD', 'CTV Toronto HD', 'Global TV HD', 'Citytv HD',
      'TSN 1 HD', 'TSN 2 HD', 'TSN 3 HD', 'TSN 4 HD', 'TSN 5 HD',
      'Sportsnet One HD', 'Sportsnet East HD', 'Sportsnet West HD', 'Sportsnet 360 HD',
      'CP24 HD', 'BNN Bloomberg Canada', 'Showcase Canada HD', 'W Network HD',
      'TVA Quebec HD',
    ],
  },
  {
    id: 'uk-channels',
    region: 'UK',
    name: 'UK Entertainment & Sports',
    channels: [
      'BBC One HD', 'BBC Two HD', 'ITV 1 HD', 'Channel 4 HD',
      'Channel 5 HD', 'Sky Sports Main Event', 'Sky Sports Premier League', 'Sky Sports F1',
      'TNT Sports 1 UK', 'TNT Sports 2 UK', 'Sky Cinema Premiere', 'Sky Atlantic HD',
      'Dave HD', 'E4 HD', 'BBC News UK',
    ],
  },
  {
    id: 'international-global',
    region: 'International',
    name: 'Latin America, Europe & Global',
    channels: [
      'Canal de las Estrellas', 'Azteca Uno', 'ESPN Deportes HD', 'Fox Deportes HD',
      'Caracol TV', 'RCN Colombia', 'TF1 France HD', 'Canal+ France',
      'ARD Germany HD', 'ZDF Germany HD', 'RAI 1 Italy HD', 'Sky Sport Uno Italy',
      'TVE La 1 Spain', 'Antena 3 Spain', 'RTP 1 Portugal', 'Al Jazeera English',
      'DW English HD', 'France 24 English',
    ],
  },
];
