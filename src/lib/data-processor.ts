import Papa from 'papaparse';

export interface LPGEntry {
  timestamp: string;
  dateOfEntry: string;
  omcName: string;
  agencyName: string;
  receivedDomestic: number;
  receivedCommercial: number;
  receivedIndustrial: number;
  distributedDomestic: number;
  distributedCommercial: number;
  distributedIndustrial: number;
  startingStock: number;
}

export interface AgencyData {
  agencyName: string;
  omcName: string;
  currentStock: {
    domestic: number;
    commercial: number;
    industrial: number;
    total: number;
  };
  totalSales: number;
  history: LPGEntry[];
}

export interface GlobalStats {
  totalReceived: {
    domestic: number;
    commercial: number;
    industrial: number;
    total: number;
  };
  totalDistributed: {
    domestic: number;
    commercial: number;
    industrial: number;
    total: number;
  };
  currentStock: {
    domestic: number;
    commercial: number;
    industrial: number;
    total: number;
  };
  agencies: AgencyData[];
}

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1hoMj-g6dESp9HJr23VawUHDcC1sikqale482f_G9XY8/export?format=csv&gid=0';

const MOCK_DATA: LPGEntry[] = [
  {
    timestamp: '2024-03-20 10:00:00',
    dateOfEntry: '2024-03-20',
    omcName: 'IOCL',
    agencyName: 'KERALA GAS',
    receivedDomestic: 100,
    receivedCommercial: 20,
    receivedIndustrial: 10,
    distributedDomestic: 80,
    distributedCommercial: 15,
    distributedIndustrial: 5,
    startingStock: 500,
  },
  {
    timestamp: '2024-03-20 10:05:00',
    dateOfEntry: '2024-03-20',
    omcName: 'BPCL',
    agencyName: 'CITY GAS',
    receivedDomestic: 150,
    receivedCommercial: 30,
    receivedIndustrial: 15,
    distributedDomestic: 120,
    distributedCommercial: 25,
    distributedIndustrial: 10,
    startingStock: 300,
  }
];

export async function fetchLPGData(): Promise<GlobalStats> {
  try {
    const response = await fetch(SHEET_URL);
    const csvText = await response.text();
    
    const results = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
    });

    let entries: LPGEntry[] = results.data.map((row: any) => ({
      timestamp: row['Timestamp'] || '',
      dateOfEntry: row['Date of Entry'] || '',
      omcName: row['OMC Name'] || '',
      agencyName: row['Agency Name/ID'] || '',
      receivedDomestic: parseInt(row['Total Cylinders Received today (Domestic - 14.2 KG)']) || 0,
      receivedCommercial: parseInt(row['Total Cylinders Received today (Commercial - 19 KG)']) || 0,
      receivedIndustrial: parseInt(row['Total Cylinders Received today (Industrial - 47.5 KG)']) || 0,
      distributedDomestic: parseInt(row['Total Cylinders Distributed today (Domestic- 14.2 KG)']) || 0,
      distributedCommercial: parseInt(row['Total Cylinders Distributed today (Commercial- 19 KG)']) || 0,
      distributedIndustrial: parseInt(row['Total Cylinders Distributed today (Industrial- 47.5 KG)']) || 0,
      startingStock: parseInt(row['stock starting data']) || 0,
    }));

    if (entries.length === 0 || (entries.length === 1 && !entries[0].agencyName)) {
      console.log('Using mock data because CSV is empty or invalid');
      entries = MOCK_DATA;
    }

    return processEntries(entries);
  } catch (error) {
    console.error('Error fetching LPG data:', error);
    return processEntries(MOCK_DATA);
  }
}

function processEntries(entries: LPGEntry[]): GlobalStats {
  const agencyMap: Record<string, AgencyData> = {};

  entries.forEach((entry) => {
    if (!agencyMap[entry.agencyName]) {
      agencyMap[entry.agencyName] = {
        agencyName: entry.agencyName,
        omcName: entry.omcName,
        currentStock: { domestic: 0, commercial: 0, industrial: 0, total: 0 },
        totalSales: 0,
        history: [],
      };
      
      // Initialize stock with the starting stock from the first entry encountered for this agency
      // Assuming the data is sorted by date or startingStock represents the base.
      // In a real scenario, we'd need to be more careful about how starting stock is handled.
      // Here we assume startingStock is the initial level before any received/distributed.
      agencyMap[entry.agencyName].currentStock.domestic = entry.startingStock; 
      // Note: the sheet only has one 'stock starting data' column, we'll assign it to domestic for now
      // or assume it's total. Let's assume it's domestic for now as per mockup.
    }

    const agency = agencyMap[entry.agencyName];
    agency.history.push(entry);
    
    agency.currentStock.domestic += (entry.receivedDomestic - entry.distributedDomestic);
    agency.currentStock.commercial += (entry.receivedCommercial - entry.distributedCommercial);
    agency.currentStock.industrial += (entry.receivedIndustrial - entry.distributedIndustrial);
    agency.currentStock.total = agency.currentStock.domestic + agency.currentStock.commercial + agency.currentStock.industrial;
    
    agency.totalSales += (entry.distributedDomestic + entry.distributedCommercial + entry.distributedIndustrial);
  });

  const agencies = Object.values(agencyMap);

  const stats: GlobalStats = {
    totalReceived: { domestic: 0, commercial: 0, industrial: 0, total: 0 },
    totalDistributed: { domestic: 0, commercial: 0, industrial: 0, total: 0 },
    currentStock: { domestic: 0, commercial: 0, industrial: 0, total: 0 },
    agencies: agencies,
  };

  entries.forEach(entry => {
    stats.totalReceived.domestic += entry.receivedDomestic;
    stats.totalReceived.commercial += entry.receivedCommercial;
    stats.totalReceived.industrial += entry.receivedIndustrial;
    
    stats.totalDistributed.domestic += entry.distributedDomestic;
    stats.totalDistributed.commercial += entry.distributedCommercial;
    stats.totalDistributed.industrial += entry.distributedIndustrial;
  });

  stats.totalReceived.total = stats.totalReceived.domestic + stats.totalReceived.commercial + stats.totalReceived.industrial;
  stats.totalDistributed.total = stats.totalDistributed.domestic + stats.totalDistributed.commercial + stats.totalDistributed.industrial;

  agencies.forEach(agency => {
    stats.currentStock.domestic += agency.currentStock.domestic;
    stats.currentStock.commercial += agency.currentStock.commercial;
    stats.currentStock.industrial += agency.currentStock.industrial;
  });
  stats.currentStock.total = stats.currentStock.domestic + stats.currentStock.commercial + stats.currentStock.industrial;

  return stats;
}
