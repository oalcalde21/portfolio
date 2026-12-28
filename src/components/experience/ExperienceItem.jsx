/**
 * ExperienceItem - displays a single job experience entry.
 * 
 * Shows:
 * - Company name (translated)
 * - Time period
 * - Position and location
 * - Multiple description paragraphs (translated)
 * - Technology/skills chips (translated)
 * 
 * Each field is translated using the LanguageContext.
 */

// Maps company names to their translation keys
const expKeys = {
  "Advice": { title: "expAdviceTitle", pos: "expAdvicePos", time: "expAdviceTime", desc: "expAdviceDesc", desc2: "expAdviceDesc2" },
  "AltasWeb": { title: "expAltasTitle", pos: "expAltasPos", time: "expAltasTime", desc: "expAltasDesc", desc2: "expAltasDesc2" },
  "Urudata": { title: "expUruTitle", pos: "expUruPos", time: "expUruTime", desc: "expUruDesc" },
  "HYC Hardware": { title: "expHycTitle", pos: "expHycPos", time: "expHycTime", desc: "expHycDesc" },
  "RCI Latinoamericana (Travel + Leisure)": { title: "expRciTitle", pos: "expRciPos", time: "expRciTime", desc: "expRciDesc", desc2: "expRciDesc2", desc3: "expRciDesc3", desc4: "expRciDesc4", desc5: "expRciDesc5" },
  "ITS - Infrastructure Technology Services": { title: "expItsTitle", pos: "expItsPos", time: "expItsTime", desc: "expItsDesc", desc2: "expItsDesc2", desc3: "expItsDesc3", desc4: "expItsDesc4" },
  "Infocorp": { title: "expInfoTitle", pos: "expInfoPos", time: "expInfoTime", desc: "expInfoDesc", desc2: "expInfoDesc2", desc3: "expInfoDesc3" },
};

// Maps tech names to their translation keys
const techKeys = {
  "IT Operations": "techITOperations",
  "Incident Management": "techIncidentManagement",
  "Process Improvement": "techProcessImprovement",
  "ITIL": "techITIL",
  "English Support": "techEnglish",
  "Fast Adaptation": "techAdaptation",
  "Windows": "techWindows",
  "Windows AIK": "techWindowsAIK",
  "Sysprep": "techSysprep",
  "Office 365": "techOffice365",
  "Vendor Management": "techVendor",
  "Networking": "techNetworking",
  "iOS": "techIOS",
  "Data Center": "techDataCenter",
  "Coordination": "techCoordination",
  "VIP Support": "techVIP",
  "Global Support": "techGlobal",
  "Hardware Repair": "techHardware",
  "Data Migration": "techDataMigration",
  "Backups": "techBackups",
  "DGI Software": "techDGI",
  "ServiceNow": "statsServiceNow",
  "Intune": "statsIntune",
  "Autopilot": "techAutopilot",
  "Crowdstrike": "techCrowdstrike",
  "SCCM": "techSCCM",
  "MS Teams": "techMSTeams",
  "Microsoft Server": "techMicrosoftServer",
  "Snowflake": "techSnowflake",
  "SQL": "techSQL",
  "PowerBi": "techPowerBi",
  "Zscaler": "techZscaler",
  "VPN": "techVPN",
  "Meraki": "techMeraki",
  "PaperCut": "techPaperCut",
  "OSD Images": "techOSDImages",
  "Bitlocker": "techBitlocker",
  "Global Teams": "techGlobalTeams",
  "Massive Migrations": "techMassiveMigrations",
};

import { Chip } from "../util/Chip";
import Reveal from "../util/Reveal";
import { useLanguage } from "../../context/LanguageContext";

export const ExperienceItem = ({ title, position, time, location, description, tech }) => {
  const { t } = useLanguage();
  const keys = expKeys[title] || {};
  
  // Translate all the fields
  const translatedTitle = keys.title ? t(keys.title) : title;
  const translatedPos = keys.pos ? t(keys.pos) : position;
  const translatedTime = keys.time ? t(keys.time) : time;
  const translatedDesc = keys.desc ? t(keys.desc) : description;
  const translatedDesc2 = keys.desc2 ? t(keys.desc2) : null;
  const translatedDesc3 = keys.desc3 ? t(keys.desc3) : null;
  const translatedDesc4 = keys.desc4 ? t(keys.desc4) : null;
  const translatedDesc5 = keys.desc5 ? t(keys.desc5) : null;

  // Translate each technology
  const translateTech = (techItem) => {
    const key = techKeys[techItem];
    return key ? t(key) : techItem;
  };

  return (
    <div className="mb-6 border-b pb-6 border-zinc-700">
      {/* Header: title and time */}
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 mb-2">
        <Reveal>
          <span className="font-bold text-xl">{translatedTitle}</span>
        </Reveal>
        <Reveal>
          <span>{translatedTime}</span>
        </Reveal>
      </div>

      {/* Subheader: position and location */}
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 mb-4">
        <Reveal>
          <span className="text-green-400 font-bold">{translatedPos}</span>
        </Reveal>
        <Reveal>
          <span>{location}</span>
        </Reveal>
      </div>
      
      {/* Description paragraphs - conditionally rendered if they exist */}
      <Reveal>
        <p className="mb-4 text-zinc-300 leading-relaxed">{translatedDesc}</p>
      </Reveal>
      {translatedDesc2 && (
        <Reveal>
          <p className="mb-4 text-zinc-300 leading-relaxed">{translatedDesc2}</p>
        </Reveal>
      )}
      {translatedDesc3 && (
        <Reveal>
          <p className="mb-4 text-zinc-300 leading-relaxed">{translatedDesc3}</p>
        </Reveal>
      )}
      {translatedDesc4 && (
        <Reveal>
          <p className="mb-4 text-zinc-300 leading-relaxed">{translatedDesc4}</p>
        </Reveal>
      )}
      {translatedDesc5 && (
        <Reveal>
          <p className="mb-6 text-zinc-300 leading-relaxed">{translatedDesc5}</p>
        </Reveal>
      )}
      
      {/* Technology chips */}
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <Chip key={item}>{translateTech(item)}</Chip>
          ))}
        </div>
      </Reveal>
    </div>
  );
};
