export const mockCivicData = {
  contests: [
    {
      type: "Lok Sabha",
      office: "Member of Parliament",
      candidates: [
        { 
          name: "Rajesh Sharma", 
          party: "Bharatiya Janata Party (BJP)", 
          education: "B.Tech, IIT Delhi",
          profession: "Engineer / Social Worker",
          assets: "₹4.5 Cr",
          criminalCases: "0",
          summary: "Focus on digital infrastructure, Make in India, and youth employment.", 
          color: "bg-orange-500" 
        },
        { 
          name: "Anita Desai", 
          party: "Indian National Congress (INC)", 
          education: "MA Economics, JNU",
          profession: "Professor",
          assets: "₹2.1 Cr",
          criminalCases: "0",
          summary: "Focuses on rural distress, NYAY scheme, and healthcare accessibility.", 
          color: "bg-blue-600" 
        }
      ]
    },
    {
      type: "Vidhan Sabha",
      office: "Member of Legislative Assembly",
      candidates: [
        { 
          name: "Vikram Singh", 
          party: "Regional Party (XYZ)", 
          education: "LLB",
          profession: "Lawyer",
          assets: "₹12.3 Cr",
          criminalCases: "2 (Pending inquiry)",
          summary: "Incumbent. Promised to improve local road networks and city water supply.", 
          color: "bg-green-600" 
        },
        { 
          name: "Priya Patel", 
          party: "Aam Aadmi Party (AAP)", 
          education: "MBA",
          profession: "Entrepreneur",
          assets: "₹1.8 Cr",
          criminalCases: "0",
          summary: "Challenger. Focuses on free electricity subsidies, mohalla clinics, and school reform.", 
          color: "bg-yellow-500" 
        }
      ]
    }
  ],
  pollingLocations: [
    {
      address: {
        locationName: "Kendriya Vidyalaya Polling Booth #42",
        line1: "Sector 14, Main Road",
        city: "Mumbai",
        state: "MH",
        zip: "400001"
      },
      pollingHours: "7:00 AM - 6:00 PM",
      distance: "850 m",
      travelTime: "4 mins (driving)",
      queueEstimate: "25 mins"
    }
  ]
};

export const mockAlerts = [
  { type: "traffic", message: "🚧 10-min traffic delay near Sector 14 junction." },
  { type: "queue", message: "🕐 Current queue at Booth #42 is slightly higher than usual (Est. 25 mins)." }
];

export const mockTimeline = [
  { id: 1, title: "Last Day to Register / Update EPIC", date: "2026-03-15", completed: false, isPast: true },
  { id: 2, title: "Lok Sabha Phase 3 Voting", date: "2026-04-20", completed: false, isPast: false },
  { id: 3, title: "Counting Day (Results)", date: "2026-05-16", completed: false, isPast: false }
];

export const mockAiResponses: Record<string, string> = {
  "Can I vote without EPIC card?": "Yes, you can vote if your name is on the electoral roll. You can show an alternate photo ID like your Aadhaar card, PAN card, Passport, or Driving License at the booth.",
  "How to check if my name is on the list?": "You can verify your name on the NVSP (National Voters' Service Portal) website or use the Voter Helpline app using your EPIC number.",
  "What is the VVPAT?": "VVPAT stands for Voter Verifiable Paper Audit Trail. It allows you to verify that your vote cast on the EVM has been recorded correctly by printing a slip visible for 7 seconds.",
  "default": "Namaste! I'm CiviBot, your digital civic assistant. I can help you understand your local candidates, check voting documents, or find your polling booth. How can I assist you today?"
};
