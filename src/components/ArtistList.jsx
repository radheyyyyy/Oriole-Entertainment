import React, { useState, useEffect } from 'react';
import { X, Calendar, ExternalLink, FileText, Link2, Lock, CheckCircle2 } from 'lucide-react';

const ArtistList = () => {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyData = [
      {
        id: "KANAN GILL- ORIOLE SPONSORSHIP DECK_compressed.pdf",
        name: "Kanan Gill",
        image: "kanan-gill.jpg",
        description: "Top standup comedian known for his witty humor and observational comedy.",
        shows: [
          "Feb 20, 2027 - Delhi",
          "Feb 21, 2027 - Delhi"
        ],
        instagram: "https://www.instagram.com/kanangill/"
      },

      {
        id: "Shilpa Rao Ghazal Tour Deck.pdf",
        name: "Shilpa Rao",
        image: "shilpa-rao.jpg",
        description: "Renowned playback singer known for her soulful voice and chart-topping hits.",
        shows: [
          "Feb 2027 (Tentative) - Delhi",
          "Feb 2027 (Tentative) - Pune",
          "Feb 2027 (Tentative) - Jaipur",
          "March 2027 (Tentative) - Kolkata",
          "March 2027 (Tentative) - Hyderabad",
          "March 2027 (Tentative) - Bangalore",
          "March 2027 (Tentative) - Shanmukhananda, Mumbai"
        ],
        instagram: "https://www.instagram.com/shilparao/?hl=en",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },

      {
        id: "hifaf",
        name: "HIFAF",
        image: "hifaf.jpg",
        description: "Himalayan Indie Film and Arts Festival.",
        status: "executed",
        statusLabel: "HIFAF'26 SUCCESSFULLY EXECUTED",
        upcomingNotice: {
          label: "2027",
          value: "To Be Announced"
        },
        shows: [],
        instagram: "https://www.instagram.com/hifaf_/?hl=en",
        driveLink: {
          name: "Carvaan- After Movies/Shots",
          url: "https://drive.google.com/drive/folders/1Gb_JhNpGytbxHncJyufrw2mM5oIJrqrc"
        },
        pdfs: [
          { name: "Mountain Sound", file: "1. MOUNTAIN SOUND LAB_compressed.pdf" },
          { name: "Reforge Himalayas", file: "2. REFORGE THE HIMALAYAS_compressed.pdf" },
          { name: "Colours of Hifaf", file: "3. COLOURS OF HIFAF_compressed.pdf" },
          { name: "Ride Shoot Edit", file: "4. RIDE SHOOT EDIT_compressed.pdf" }
        ]
      },

     

      {
        id: "Harsh Gujral sponsorship deck_compressed.pdf",
        name: "Harsh Gujral",
        image: "harsh-gujral.jpg",
        description: "High-energy standup comedian with great crowd work.",
        shows: [
       
          
          "Jan 02, 2027 - Panipat",
          "Jan 03, 2027 - Mohali",
          "Jan 28, 2027 - Amritsar",
          "Jan 24, 2027 - Hyderabad",
          "Jan 28, 2027 - Amritsar",
          "Jan 29, 2027 - Bathinda",
          "Jan 30, 2027 - Jalandhar",
          "Jan 31, 2027 - Ludhiana",
          "Feb 05, 2027 - Mumbai",
          "Feb 06, 2027 - Nagpur",
          "Feb 07, 2027 - Amravati",
          "Feb 12, 2027 - Surat",
          "Feb 13, 2027 - Vadodara",
          "Feb 14, 2027 - Ahmedabad",
          "Feb 20, 2027 - Chandigarh",
        ],
        instagram: "https://www.instagram.com/realharshgujral/"
      },

      {
        id: "Avinash Gupta_compressed.pdf",
        name: "Avinash Gupta",
        image: "avinash-gupta.jpg",
        description: "Rising star with a unique blend of storytelling.",
        shows: [
         "Jan 22, 2027 - Kolkata",
         "Jan 23, 2027 - Bengaluru",
         "Jan 24, 2027 - Chennai / Guwahati",
         "Feb 6, 2027 - Indore",
         "Feb 7, 2027 - Delhi",
         "Feb 20, 2027 - Mumbai",
         "Feb 21, 2027- Pune",
         "March 12, 2027 - Jabalpur",
         "March 13, 2027 - Raipur",
         "March 14, 2027 - Nagpur",
         "Apr 2, 2027 - Surat",
         "Apr 3, 2027 - Ahmedabad",
         "Apr 4, 2027 - Vadodara", 
          
        ],
        instagram: "https://www.instagram.com/just.avinashgupta/"
      },

      {
        id: "bassideck44.pdf",
        name: "Anubhav Singh Bassi",
        image: "bassi.jpg",
        description: "Master of relatable anecdotes and storytelling.",
        shows: [
          
      
      
      "Tentative - Ajmer",
      "Tentative - Jaipur",
      "Tentative - Jodhpur",
      "Tentative - Udaipur",
      "Tentative - Bikaner",
      "Tentative - Aurangabad",
      "Tentative - Nashik",
      "Tentative - Pune",
      "Tentative - Mumbai",
      "Tentative - Surat",
      "Tentative - Vadodara",
      "Tentative - Ahmedabad",
      "Tentative - Bhopal",
      "Tentative - Indore",
      "Tentative - Raipur",
      "Tentative - Nagpur",
      "Tentative - Hyderabad",
      "Tentative - Bengaluru",
      "Tentative - Chennai",
      "Tentative - Raipur",
      "Tentative - Kolkata",
      "Tentative - Guwahati",
      "Tentative - Varanasi",
      "Tentative - Lucknow",
      "Tentative - Kanpur",
      "Tentative - Dehradun",
      "Tentative - Chandigarh",
      "Tentative - Delhi",
      "Tentative - Gurugram",
      "Tentative - Agra",
      "Tentative - Bhubaneshwar",
      "Tentative - Ghaziabad",
        
        ],
        instagram: "https://www.instagram.com/be_a_bassi/",
        sponsorship: {
          titleSponsor: {
            status: 'sponsored',
            sponsorName: 'NAWGATI',
            logo: '/images/brands/nawgati_dark.svg'
          },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },

      {
        id: "Khan Saab Sponsorship Deck.pdf",
        name: "Khan Saab",
        image: "khan-saab.png",
        description: "Soulful Punjabi and Sufi singer known for his emotionally charged sound and generational hits.",
        shows: [
          "Jan 31, 2027 - Gurugram (Venue TBA)",
          "Feb 6, 2027 - Pune",
          "Feb 7, 2027 - Mumbai",
          "Feb 13, 2027 - Dehradun",
          "Feb 14, 2027 - Chandigarh",
          "Feb 20, 2027 -  Lucknow",
          "Feb 27, 2027 - Bangalore",
          "Mar 7, 2027 - Delhi"
        ],
        instagram: "https://www.instagram.com/realkhansaab/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },

      {
        id: "Lakhwinder Wadali Deck (1)_compressed.pdf",
        name: "Lakhwinder Wadali",
        image: "lakhwinder-wadali.jpg",
        description: "Renowned classical and Sufi artist.",
        shows: [
         
          
          "Jan 9, 2027 - Chandigarh",
          "Jan 16, 2027 - Pune",
          "Jan 20, 2027 - Ludhiana",
          "Jan 23, 2027 - Kolkata",
          "Feb 14, 2027 - Mumbai",
          "Feb 27, 2027 - Gurgaon"
        ],
        instagram: "https://www.instagram.com/lakhwinderwadaliofficial/"
      },

      {
        id: "Rabbi Shergill  (1)_compressed.pdf",
        name: "Rabbi Shergill",
        image: "rabbi-shergill.jpg",
        description: "Sufi rock pioneer with thought-provoking lyrics.",
        shows: [
          "Jan 30, 2027 - Bengaluru",
          "Jan 31, 2027 - Hyderabad",
          "Feb 6, 2027 - Chandigarh",
          "Feb 7, 2027 - Jammu",
          "Feb 14, 2027 - Ahmedabad",
          "Feb 20, 2027 - Pune",
          "Feb 21, 2027 - Mumbai",
          "Feb 26, 2027 - Dehradun",
          "Feb 27, 2027 - Delhi/Gurgaon",
          "Feb 28, 2027 - Jaipur"
        ],
        instagram: "https://www.instagram.com/rabbishergill/",
        sponsorship: {
          titleSponsor: {
            status: 'sponsored',
            sponsorName: 'NAWGATI',
            logo: '/images/brands/nawgati_dark.svg'
          },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },

      {
        id: "Ravi Gupta Sponsorship Deck (2)_compressed.pdf",
        name: "Ravi Gupta",
        image: "ravi-gupta.jpg",
        description: "Observational comedy that hits right at home.",
        shows: [
        
         
          
          
          
          "Dec 26, 2026 - Sophia Bhabha Auditorium, Mumbai",
          "Dec 27, 2026 - Sir Mutha Venkatasubba Rao Concert Hall: Chennai",
          "Dec 28, 2026 - Akola",
          "Dec 31, 2026 - Durg",
          "Jan 1, 2027 - Raipur",
          "Jan 2, 2027 - MLR Cultural Centre, Whitefield: Bengaluru",
          "Jan 3, 2027 - Sanghli",
          "Jan 8, 2027 - Surat",
          "Jan 9, 2027 - Vadodara",
          "Jan 10, 2027 - Ahmedabad",
          "Jan 11, 2027 - Rajkot",
          "Jan 15, 2027 - Bhubaneswar",
          "Jan 16, 2027 - Patna",
          "Jan 17, 2027 - Kolkata",
          "Jan 22, 2027 - Bengaluru",
          "Jan 23, 2027 - Bengaluru",
          "Jan 24, 2027 - Bengaluru",
          "Jan 27, 2027 - Buntara Bhavana, Pune",
          "Jan 28, 2027 - Agra",
          "Jan 29, 2027 - Kanpur",
          "Jan 30, 2027 - Lucknow",
          "Jan 31, 2027 - Varanasi",
          "Feb 4, 2027 - Bikaner",
          "Feb 5, 2027 - Jodhpur",
          "Feb 6, 2027 - Udaipur",
          "Feb 7, 2027 - Jaipur",
          "Feb 8, 2027 - Alwar",
          "Feb 12, 2027 - Nashik",
          "Feb 13, 2027 - Aurangabad",
          "Feb 14, 2027 - Mumbai",
          "Feb 19, 2027 - Goa",
          "Feb 20, 2027 - Mangalore",
          "Feb 21, 2027 - Bangalore",
          "Feb 26, 2027 - Kullu",
          "Feb 27, 2027 - Delhi",
          "Feb 28, 2027 - Chandigarh",
          "Mar 5, 2027 - Atal Bihari Vajpayee Auditorium, Surat",
          "Mar 6, 2027 - Pandit Dindayal Upadhyay Auditorium : Ahmedabad",
          "Mar 7, 2027 - Pandit Dindayal Upadhyay Nagargruh: Vadodara",
          "Mar 12, 2027 - Devgarh",
          "Mar 13, 2027 - Ranchi",
          "Mar 14, 2027 - Jamshedpur",
          "Mar 19, 2027 - Chennai",
          "Mar 20, 2027 - Kolkata",
          "Mar 21, 2027 - Asansol",
          "Mar 26, 2027 - Bangalore",
          "Mar 27, 2027 - Mumbai",
          "Mar 28, 2027 - Pune"
        ],
        instagram: "https://www.instagram.com/shudhdesicomic/"
      },

      {
        id: "Ruchika Lohiya - Chikka Deck (1)_compressed.pdf",
        name: "Ruchika Lohiya (Chikka)",
        image: "ruchika-lohiya.jpg",
        description: "A Poet, Storyteller and spoken word artist known for blending storytelling with poetry.",
        shows: [
          "Jan 8, 2027 - Delhi",
          "Jan 24, 2027 - Jaipur",
          "Jan 16, 2027 - Kolkata",
        ],
        instagram: "https://www.instagram.com/__chikka/"
      },

      {
        id: "Akanksha Grover Sponsorship Deck.pdf",
        name: "Akanksha Grover",
        image: "akanksha-grover.jpg",
        description: "Akanksha Grover is a classical and semi-classical vocalist known for performing ghazals, poetry, and intimate baithak (mehfil-style) musical gatherings",
        shows: [
        
          "Feb 27, 2027 - Shanmukhanda Auditorium, Mumbai",
          "Feb 2027 (Tentative) - Shilpkala Vedika, Hyderabad",
          "Feb 2027 (Tentative) - Prestige, Bangalore",
          "Feb 2027 (Tentative) - Buntara Bhawan, Pune",
          "Feb 2027 (Tentative) - PDPU, Ahmedabad"
        ],
        instagram: "https://www.instagram.com/akankssha.groverr/"
      },

      {
        id: "Karma Live  October 2026_compressed.pdf",
        name: "Karma",
        image: "karma.jpg",
        description: "Dynamic rapper and hip-hop artist with hard-hitting lyrics.",
        shows: [
         "Feb 6, 2027 - New Delhi"
        ],
        instagram: "https://www.instagram.com/karmathelekhak/?hl=en",
        sponsorship: {
          titleSponsor: {
            status: 'sponsored',
            sponsorName: 'NAWGATI',
            logo: '/images/brands/nawgati_dark.svg'
          }
        }
      },
      {
        id: "Bharat Chauhan Sponsorship Deck.pdf",
        name: "Bharat Chauhan",
        image: "bharat-chauhan.jpg",
        description: "Acclaimed indie singer-songwriter known for introspective songwriting and evocative vocals.",
        shows: [
          "Talkatora Stadium, Delhi",
          "Phoenix Mall, Mumbai",
          "High Spirits, Pune",
          "Studio XO, Hyderabad",
          "The Humming Tree, Bangalore",
          "Studio XO, Dehradun",
          "Odin, Guwahati",
          "Studio XO, Chandigarh",
          "Bellaciao, Lucknow",
          "Boss, Jaipur",
          "Refinery, Kolkata"
        ],
        instagram: "https://www.instagram.com/bharatchauhanmusic/?hl=en"
      },
      {
        id: "Hargun Kaur _compressed.pdf",
        name: "Hargun Kaur",
        image: "hargun-kaur.jpg",
        description: "Versatile singer and performer known for her captivating voice.",
        shows: ["TBA"],
        instagram: "https://www.instagram.com/iamhargunkaur/?hl=en"
      },
      {
        id: "Vikas Kush Sharma _compressed.pdf",
        name: "Vikas Kush Sharma",
        image: "vikas-kush-sharma.png",
        description: "Standup comedian known for his hilarious and engaging performances.",
        shows: [
          
        
          "Dec 27, 2026 - IRDT, Dehradun",
          "Dec 31, 2026 - Guftagu, Gurugram",
          "Jan 1, 2027 - Guftagu, Gurugram",
          "Jan 2, 2027 - To Be Announced",
          "Jan 3, 2027 - To Be Announced",
          "Jan 8, 2027 - To Be Announced",
          "Jan 9, 2027 - Udaipur",
          "Jan 10, 2027 - To Be Announced",
          "Jan 15, 2027 - To Be Announced",
          "Jan 16, 2027 - Koramangala Club, Bengaluru",
          "Jan 17, 2027 - KLN Prasad, Hyderabad",
          "Jan 22, 2027 - To Be Announced",
          "Jan 23, 2027 - Gwalior",
          "Jan 24, 2027 - PDPU, Jhansi",
          "Jan 29, 2027 - Performing Arts, Surat",
          "Jan 30, 2027 - BPC, Vadodara",
          "Jan 31, 2027 - HK Hall, Ahmedabad",
          "Feb 1, 2027 - Hemu Gadvi Mini, Rajkot",
          "Feb 5, 2027 - The Circle, Ranchi",
          "Feb 6, 2027 - Bhartiya Nritya Kala Mandir, Patna",
          "Feb 7, 2027 - Ravindra Tirtha, Kolkata",
          "Feb 12, 2027 - To Be Announced",
          "Feb 13, 2027 - CP 67, Chandigarh",
          "Feb 14, 2027 - Guftagu, Gurugram",
          "Feb 19, 2027 - To Be Announced",
          "Feb 20, 2027 - Jaipuria, Lucknow",
          "Feb 21, 2027 - Commissionerate, Varanasi",
          "Feb 26, 2027 - To Be Announced",
          "Feb 27, 2027 - Ghalib, Delhi",
          "Feb 28, 2027 - Nehru, Pune",
          "Mar 5, 2027 - To Be Announced",
          "Mar 6, 2027 - Ludhiana",
          "Mar 7, 2027 - Jammu (TBA)",
          "Mar 12, 2027 - To Be Announced",
          "Mar 13, 2027 - Ravindra Bhawan, Bhopal",
          "Mar 14, 2027 - Wow Crust, Indore",
          "Mar 22, 2027 - Guftagu, Gurugram",
          "Mar 26, 2027 - To Be Announced",
          "Mar 27, 2027 - Kanpur",
          "Mar 28, 2027 - Agra",
          "Apr 2, 2027 - To Be Announced",
          "Apr 3, 2027 - Raipur (TBA)",
          "Apr 4, 2027 - Chitnavis Centre, Nagpur",
          "Apr 9, 2027 - Guftagu, Gurugram",
          "Apr 10, 2027 - Auditorium, Noida",
          "Apr 11, 2027 - RIC, Jaipur",
          "Apr 16, 2027 - To Be Announced",
          "Apr 17, 2027 - The Music Academy, Chennai",
          "Apr 18, 2027 - Maquinez Palace, Goa",
          "Apr 24, 2027 - TM Audi, Bikaner",
          "Apr 25, 2027 - Marudhara Association, Jodhpur",
          "Apr 30, 2027 - Guftagu, Gurugram",
          "May 1, 2027 - To Be Announced",
          "May 2, 2027 - Guwahati"
        ],
        instagram: "https://www.instagram.com/vikaskushsharma/?hl=en"
      },
      {
        id: "Splash n Play 2027.pdf",
        name: "Splash n Play",
        image: "splash-n-play.png",
        description: "Splash N Play — A family-friendly kids entertainment experience featuring water slides, splash pools, foam parties, adventure activities, games, mascots and interactive experiences.",
        shows: ["To Be Announced"],
        instagram: "https://www.instagram.com/splash.n.play/"
      },
      {
        id: "TFE DECK (1)-compressed.pdf",
        name: "TFE - There Is Funny Everywhere",
        image: "tfe.png",
        description: "A stand-up comedy show that travels across India to discover the next wave of comedians.",
        shows: ["To Be Announced"],
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },
      {
        id: "",
        name: "Jamie Lever",
        image: "jamie-lever.jpg",
        description: "Stand-up comedian, actor, and impressionist known for her electrifying performances.",
        shows: [
          "To Be Announced"
        ],
        instagram: "https://www.instagram.com/its_jamielever/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },
      {
        id: "Jasleen Royal Sponsorship Deck.pdf",
        name: "Jasleen Royal",
        image: "jasleen-royal.jpg",
        description: "Jasleen Kaur Royal is an Indian singer, songwriter and composer who sings in Punjabi, Hindi, Bengali and Gujarati. In 2022, she won the Filmfare Award for Best Music Director for the film Shershaah (2021).",
        shows: [
          "Feb 14, 2027 - Mumbai",
          "March 7, 2027 - Delhi"
        ],
        instagram: "https://www.instagram.com/jasleenroyal/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },
      {
        id: "",
        name: "Prateek Kuhad",
        image: "prateek-kuhad.jpg",
        description: "Prateek Kuhad is an Indian singer-songwriter and musician who makes independent music in Hindi and English. He is best known for his tracks \"Kasoor\" and \"Co2\".",
        shows: [
           "Jan 30, 2027 - Delhi",
           "Feb 12, 2027 - Chennai",
           "Feb 27, 2027 - Mumbai",
           "March 5, 2027 - Ahmedabad",
           "March 6, 2027 - Ahmedabad",
           "March 7, 2027 - Ahmedabad",
           "March 12, 2027 - Bengaluru",
           "March 13, 2027 - Bengaluru",
           "March 14, 2027 - Bengaluru",
           "March 20, 2027 - Kolkata",
           "March 21, 2027 - Hyderabad", 
        ],
        instagram: "https://www.instagram.com/prateekkuhad/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },
      {
        id: "",
        name: "Pranit More",
        image: "pranit-more.jpg",
        description: "Pranit More is an Indian stand-up comedian, television personality and former radio jockey. He is noted for his observational humor rooted in Indian daily life and culture, and rose to mainstream fame as a contestant in Bigg Boss 19.",
        shows: [
          "To Be Announced"
        ],
        instagram: "https://www.instagram.com/rj_pranit/"
      },
      {
        id: "Anuv Jain Sponsorship Deck.pdf",
        name: "Anuv Jain",
        image: "anuv-jain.jpg",
        description: "Headlining Astitva 2027 — the voice of India's Gen Z with 18M+ Spotify monthly listeners, 1.8B YouTube views, and 4M Instagram followers.",
        shows: [
          "Feb 20, 2027 - KD Jadhav Stadium, Delhi"
        ],
        instagram: "https://www.instagram.com/anuvjain/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      },
      {
        id: "NO WAY Comedy Festival Gurgaon Deck.pdf",
        name: "NO WAY! Comedy Festival",
        image: "no-way-comedy-festival.jpg",
        description: "India's biggest multi-genre comedy festival featuring top headliners, shining stars & after-parties. City Takeover: Felix Mall, Gurgaon.",
        shows: [
          "Feb 13, 2027 - Felix Mall, Gurgaon",
          "Feb 14, 2027 - Felix Mall, Gurgaon"
        ],
        instagram: "https://www.instagram.com/nowaycomedyfestival/",
        sponsorship: {
          titleSponsor: { status: 'available', label: 'AVAILABLE' },
          coPoweredBy: { status: 'available', label: 'AVAILABLE' }
        }
      }
    ];

    const topArtists = ["Anubhav Singh Bassi", "Harsh Gujral", "Ravi Gupta"];
    const lastArtists = ["NO WAY! Comedy Festival"];
    const reorderedData = [
      ...dummyData.filter(a => a.name === "Anubhav Singh Bassi"),
      ...dummyData.filter(a => a.name === "Harsh Gujral"),
      ...dummyData.filter(a => a.name === "Ravi Gupta"),
      ...dummyData.filter(a => !topArtists.includes(a.name) && !lastArtists.includes(a.name)),
      ...dummyData.filter(a => a.name === "NO WAY! Comedy Festival")
    ];

    setArtists(reorderedData);
    setLoading(false);
  }, []);

  const openPdf = (filename) => {
    // Open the PDF from the public/pdfs directory
    if (!filename) return;
    window.open(`/pdfs/${encodeURIComponent(filename)}`, '_blank');
  };

  const groupShowsByMonth = (shows) => {
    const grouped = {};
    const tba = [];
    const monthNames = [
      'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
      'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'
    ];

    shows.forEach(show => {
      if (show === "To Be Announced" || show.toLowerCase().startsWith("to be announced") || show.toLowerCase().trim() === "tba") {
        tba.push({ original: show });
        return;
      }

      const splitIndex = show.indexOf('-');
      if (splitIndex !== -1) {
        const datePart = show.substring(0, splitIndex).trim();
        const cityPart = show.substring(splitIndex + 1).trim();

        const words = datePart.replace(/,/g, '').split(/\s+/);
        const foundMonth = words.find(w => monthNames.includes(w.toLowerCase().replace(/[^a-z]/g, '')));
        const foundYear = words.find(w => /^\d{4}$/.test(w));

        if (foundMonth && foundYear) {
          const cleanMonth = foundMonth.charAt(0).toUpperCase() + foundMonth.slice(1).toLowerCase();
          const isTentative = /tentative/i.test(datePart) || /tentative/i.test(show);
          const monthYear = isTentative ? `${cleanMonth} ${foundYear} (Tentative)` : `${cleanMonth} ${foundYear}`;

          if (!grouped[monthYear]) {
            grouped[monthYear] = [];
          }

          const hasDay = words.some(w => /^\d{1,2}(st|nd|rd|th)?$/.test(w));
          const displayDate = hasDay ? datePart : (isTentative ? 'Tentative' : datePart);

          grouped[monthYear].push({ date: displayDate, city: cityPart, original: show });
        } else if (words.length >= 3) {
          const monthYear = `${words[0]} ${words[2]}`;
          if (!grouped[monthYear]) {
            grouped[monthYear] = [];
          }
          grouped[monthYear].push({ date: datePart, city: cityPart, original: show });
        } else {
          tba.push({ original: show });
        }
      } else {
        tba.push({ original: show });
      }
    });

    return { grouped, tba };
  };

  return (
    <section className="artists-section">
      <h2>Key Upcoming Tours</h2>
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading artists...</p>
      ) : (
        <div className="artist-grid">
          {artists.map((artist) => {
            const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.name)}&background=random&size=150`;
            const { grouped, tba } = groupShowsByMonth(artist.shows);

            return (
              <div key={artist.id || artist.name} className="artist-card expanded-card">
                <div className="artist-header">
                  <div className="artist-image-container">
                    <img
                      src={`/images/${artist.image}`}
                      alt={artist.name}
                      className="artist-image"
                      onError={(e) => {
                        if (e.target.src !== fallbackAvatar) {
                          e.target.src = fallbackAvatar;
                        }
                      }}
                    />
                  </div>
                  <div className="artist-info">
                    <h3>{artist.name}</h3>
                    <p className="artist-desc">{artist.description}</p>
                    <div className="card-actions">
                      {artist.instagram && (
                        <a href={artist.instagram} target="_blank" rel="noopener noreferrer" className="social-button instagram">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                          Instagram
                        </a>
                      )}
                      {artist.pdfs ? (
                        artist.pdfs.map((pdf, idx) => (
                          <button key={idx} className="btn-primary btn-small" onClick={() => openPdf(pdf.file)}>
                            <FileText size={16} /> {pdf.name}
                          </button>
                        ))
                      ) : (
                        <button className="btn-primary btn-small" onClick={() => openPdf(artist.id)}>
                          <FileText size={16} /> Deck
                        </button>
                      )}
                      {artist.driveLink && (
                        <button
                          className="btn-primary btn-small"
                          onClick={() => window.open(artist.driveLink.url, '_blank')}
                        >
                          <img
                            src="/images/brands/google-drive.svg"
                            alt="Google Drive"
                            width="16"
                            height="16"
                            style={{ objectFit: 'contain', flexShrink: 0 }}
                          />
                          {artist.driveLink.name}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {artist.status === 'executed' && (
                  <div className="artist-executed-block">
                    <span className="sponsorship-badge badge-executed">
                      <CheckCircle2 size={14} strokeWidth={2.4} style={{ flexShrink: 0 }} />
                      <span>{artist.statusLabel || 'SUCCESSFULLY EXECUTED'}</span>
                    </span>
                  </div>
                )}

                {artist.sponsorship && (
                  <div className="artist-sponsorship-block">
                    {artist.sponsorship.titleSponsor && (
                      <div className="sponsorship-row">
                        <span className="sponsorship-slot-label">Title Sponsor:</span>
                        {artist.sponsorship.titleSponsor.status === 'locked' && (
                          <span className="sponsorship-badge badge-locked">
                            <Lock size={13} className="sponsor-lock-icon" />
                            <span>LOCKED</span>
                          </span>
                        )}
                        {artist.sponsorship.titleSponsor.status === 'sponsored' && (
                          <span className="sponsorship-badge badge-nawgati-light" title="Title Sponsor: NAWGATI">
                            <img
                              src={artist.sponsorship.titleSponsor.logo}
                              alt={artist.sponsorship.titleSponsor.sponsorName}
                              className="nawgati-full-logo"
                            />
                          </span>
                        )}
                        {artist.sponsorship.titleSponsor.status === 'available' && (
                          <a
                            href="mailto:brands@orioleentertainment.com"
                            className="sponsorship-badge badge-available badge-link"
                            title="Contact brands@orioleentertainment.com"
                          >
                            <span className="pulse-indicator-dot" />
                            <span>AVAILABLE</span>
                          </a>
                        )}
                      </div>
                    )}
                    {artist.sponsorship.coPoweredBy && (
                      <div className="sponsorship-row">
                        <span className="sponsorship-slot-label">Co-Powered By:</span>
                        {artist.sponsorship.coPoweredBy.status === 'available' && (
                          <a
                            href="mailto:brands@orioleentertainment.com"
                            className="sponsorship-badge badge-available badge-link"
                            title="Contact brands@orioleentertainment.com"
                          >
                            <span className="pulse-indicator-dot" />
                            <span>AVAILABLE</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="card-shows">
                  <h4 className="shows-title"><Calendar size={18} /> {artist.upcomingNotice ? 'Upcoming Shows' : (artist.status === 'executed' ? 'Event Dates' : 'Upcoming Shows')}</h4>
                  <div className="shows-table-container inline-shows">
                    {artist.upcomingNotice && (
                      <div className="month-group tba-group">
                        <h5>{artist.upcomingNotice.label}</h5>
                        <table className="shows-table">
                          <tbody>
                            <tr className="tba-row">
                              <td colSpan="2">{artist.upcomingNotice.value}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                    {Object.entries(grouped).map(([monthYear, showsList]) => (
                      <div key={monthYear} className="month-group">
                        <h5>{monthYear}</h5>
                        <table className="shows-table">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>City</th>
                            </tr>
                          </thead>
                          <tbody>
                            {showsList.map((show, idx) => (
                              <tr key={idx}>
                                <td>{show.date}</td>
                                <td>{show.city}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                    {tba.length > 0 && (
                      <div className="month-group tba-group">
                        <h5>To Be Announced</h5>
                        <table className="shows-table">
                          <tbody>
                            {tba.map((show, idx) => (
                              <tr key={idx} className="tba-row">
                                <td colSpan="2">{show.original}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ArtistList;


