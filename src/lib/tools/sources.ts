/**
 * Where a tool's rules come from.
 *
 * Every entry was opened and read at the original before it was listed, and `says` states only what that
 * text says. We describe the books in our own words and copy no passages. If a rule has no source we could check, the page says so instead
 * of borrowing the name of a famous text.
 */
type Text = { en: string; hi: string };

export interface ToolSource {
  title: string;
  by: string;
  byOrganisation?: true;
  year: number;
  /** Chapter, verse, page or rule. */
  place: Text;
  url: string;
  says: Text;
}

export const TOOL_SOURCES: Record<string, ToolSource[]> = {
  'lucky-vehicle-number': [
    {
      title: "Cheiro's Book of Numbers", by: "Cheiro", year: 1926,
      place: { en: "Letter table and planets of the numbers", hi: "अक्षरों की तालिका और अंकों के ग्रह" },
      url: "https://archive.org/details/cheirosbookofnumbers",
      says: {
        en: "Gives every letter a value from 1 to 8 and none the value 9. He calls the table Chaldean but says its origin is lost. He gives 4 to Uranus and 7 to Neptune.",
        hi: "हर अक्षर को 1 से 8 तक मान देती है, 9 किसी को नहीं। लेखक इसे कैल्डियन कहते हैं पर मानते हैं कि इसका मूल खो चुका है। वे 4 को यूरेनस और 7 को नेपच्यून देते हैं।",
      },
    },
    {
      title: "The Brihat Jataka of Varaha Mihira", by: "translated by N. Chidambaram Iyer", year: 1885,
      place: { en: "Chapter 2, verses 16 and 17", hi: "अध्याय 2, श्लोक 16 और 17" },
      url: "https://archive.org/details/b2488442x",
      says: {
        en: "Lists which of the seven planets are friends, neutral or enemies. Our table is the same for all seven. Rahu and Ketu are not in it, so for them we follow later practice.",
        hi: "सात ग्रहों में कौन मित्र, सम या शत्रु है, इसकी सूची। सातों के लिए हमारी तालिका यही है। इसमें राहु और केतु नहीं हैं, इसलिए उनके लिए हम बाद की परंपरा मानते हैं।",
      },
    },
    {
      title: "Central Motor Vehicles Rules", by: "Government of India", byOrganisation: true, year: 1989,
      place: { en: "Rule 50", hi: "नियम 50" },
      url: "https://cag.gov.in/uploads/media/Cmvr1989-20200726065919.pdf",
      says: {
        en: "Stickers and adhesive labels are not permitted on the number plate.",
        hi: "नंबर प्लेट पर स्टीकर या चिपकने वाले लेबल की अनुमति नहीं है।",
      },
    },
  ],
  'lo-shu-grid': [
    {
      title: "The Yi King (Sacred Books of the East, volume 16)", by: "James Legge", year: 1882,
      place: { en: "Introduction, chapter 2, pages 14 to 18", hi: "भूमिका, अध्याय 2, पृष्ठ 14 से 18" },
      url: "https://archive.org/details/wg916",
      says: {
        en: "Tells the legend of the tortoise from the river Lo and prints the square as 4-9-2, 3-5-7, 8-1-6, every line adding up to 15. Legge himself saw no more in it than an arithmetic puzzle.",
        hi: "लो नदी के कछुए की कथा बताती है और वर्ग को 4-9-2, 3-5-7, 8-1-6 के रूप में छापती है, जिसकी हर रेखा का योग 15 है। लेग स्वयं इसे केवल गणित की पहेली मानते थे।",
      },
    },
    {
      title: "Magic Squares and Cubes", by: "W. S. Andrews, chapter by Paul Carus", year: 1908,
      place: { en: "The Magic Square in China, pages 122 to 125", hi: "चीन में जादुई वर्ग, पृष्ठ 122 से 125" },
      url: "https://archive.org/details/magicsquarescube00andrrich",
      says: {
        en: "Says the true age of the square is unknown and puts its first certain record at about the 10th to 12th century. It mentions no use with birth dates.",
        hi: "बताती है कि वर्ग की सही आयु ज्ञात नहीं है और इसका पहला निश्चित प्रमाण लगभग 10वीं से 12वीं शताब्दी का है। जन्म तिथि के साथ इसके उपयोग का उल्लेख नहीं है।",
      },
    },
  ],
};

export const getSources = (slug: string): ToolSource[] => TOOL_SOURCES[slug] ?? [];
