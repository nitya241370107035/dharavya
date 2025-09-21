import { PlaceHolderImages } from "./placeholder-images";
import { useGLTF } from '@react-three/drei';

useGLTF.preload('/models/india.glb');
useGLTF.preload('/models/lotus_temple-v1.glb');
useGLTF.preload('/models/charminar-v1.glb');
useGLTF.preload('/models/hampi_chariot_-_momento_of_hope-v1.glb');

export type Monument = {
  id: string;
  name: string;
  summary: string;
  history: string;
  architecture: string;
  funFacts: string;
  location: {
    lat: number;
    lng: number;
  };
  modelPlaceholder: any;
  image: {
    url: string;
    hint: string;
  };
  multilingual: {
    [key: string]: {
      name: string;
      summary: string;
      history: string;
      architecture: string;
      funFacts: string;
    };
  };
};

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return {
    url: img?.imageUrl || "https://picsum.photos/seed/default/600/400",
    hint: img?.imageHint || "monument",
  };
};

const India = () => useGLTF('/models/india.glb').scene.clone();
const LotusTemple = () => useGLTF('/models/lotus_temple-v1.glb').scene.clone();
const Charminar = () => useGLTF('/models/charminar-v1.glb').scene.clone();
const HampiChariot = () => useGLTF('/models/hampi_chariot_-_momento_of_hope-v1.glb').scene.clone();


export const monuments: Monument[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    summary:
      "An ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It is a symbol of eternal love.",
    history:
      "Commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal, it also houses the tomb of Shah Jahan himself. The construction project took around 22 years to complete, involving thousands of artisans and craftsmen. It is a testament to the emperor's eternal love for his wife and remains one of the most iconic symbols of India. The Taj Mahal was designated as a UNESCO World Heritage Site in 1983 for being 'the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage'. The architectural style is a symmetrical building with an iwan (an arch-shaped doorway) topped by a large dome and finial. The building material used is brick-in-lime mortar veneered with red sandstone and marble and inlay work of precious/semi-precious stones. The main tomb was completed in 1643 and the surrounding buildings and garden were finished about 5 years later.",
    architecture:
      "The Taj Mahal is the pinnacle of Mughal architecture, blending Indian, Persian, and Islamic styles. The mausoleum is built of white marble that seems to change color depending on the daylight. The complex is perfectly symmetrical, with the tomb at its center, flanked by four minarets. The main dome is surrounded by four smaller domes and the interior is richly decorated with inlaid precious stones, using a technique known as pietra dura. The entire complex is set around a large charbagh (a four-part garden). The tomb is the central focus of the entire complex of the Taj Mahal. It is a large, white marble structure standing on a square plinth and consists of a symmetrical building with an iwan (an arch-shaped doorway) topped by a large dome and finial. Like most Mughal tombs, the basic elements are Persian in origin.",
    funFacts: "The colour of the Taj Mahal appears to change depending on the time of day and whether there's a moon at night. Over 1,000 elephants were used to transport building materials during its construction. The four minarets are slightly tilted outwards to protect the main tomb in case of an earthquake. A second, black marble Taj Mahal was planned by Shah Jahan across the river, but was never built. The inscriptions from the Quran on the walls change in size to ensure they look consistent from a distance. More than 20,000 workers from all over Asia and Europe were employed to build the monument. The architect of the Taj Mahal is not definitively known, but Ustad Ahmed Lahori is often credited.",
    location: { lat: 27.1751, lng: 78.0421 },
    modelPlaceholder: India(),
    image: findImage("monument-taj-mahal"),
    multilingual: {
      hi: {
        name: "ताज महल",
        summary: "आगरा शहर में यमुना नदी के दक्षिणी तट पर एक हाथीदांत-सफेद संगमरमर का मकबरा।",
        history: "1632 में मुगल सम्राट शाहजहाँ द्वारा अपनी पसंदीदा पत्नी मुमताज महल के मकबरे के लिए बनवाया गया था। निर्माण परियोजना को पूरा होने में लगभग 22 साल लगे, जिसमें हजारों कारीगर और शिल्पकार शामिल थे। यह सम्राट के अपनी पत्नी के प्रति शाश्वत प्रेम का प्रमाण है।",
        architecture: "ताजमहल मुगल वास्तुकला का शिखर है, जिसमें भारतीय, फारसी और इस्लामी शैलियों का मिश्रण है। मकबरा सफेद संगमरमर से बना है जो दिन के उजाले के आधार पर रंग बदलता प्रतीत होता है। यह परिसर पूरी तरह से सममित है, जिसके केंद्र में मकबरा है, जिसके चारों ओर चार मीनारें हैं।",
        funFacts: "ताजमहल का रंग दिन के समय और रात में चाँद होने या न होने के आधार पर बदलता प्रतीत होता है। इसके निर्माण के दौरान निर्माण सामग्री के परिवहन के लिए 1,000 से अधिक हाथियों का उपयोग किया गया था। भूकंप की स्थिति में मुख्य मकबरे की सुरक्षा के लिए चारों मीनारें थोड़ी बाहर की ओर झुकी हुई हैं।",
      },
    },
  },
  {
    id: "lotus-temple",
    name: "Lotus Temple",
    summary: "A Baháʼí House of Worship that was dedicated in December 1986. Notable for its flowerlike shape, it has become a prominent attraction in Delhi.",
    history:
      "Designed by Iranian architect Fariborz Sahba and completed in 1986. The land for the temple was purchased with funds donated by Ardishír Rustampúr of Hyderabad. Since its inauguration, it has become one of the most visited buildings in the world, attracting millions of people from all faiths and backgrounds. It has won numerous architectural awards for its unique design and has been featured in many publications and films. The temple was consecrated and opened to the public in December 1986. The site is in the village of Bahapur in New Delhi, National Capital Territory of Delhi.",
    architecture:
      "The building is composed of 27 free-standing marble-clad 'petals' arranged in clusters of three to form nine sides, creating a lotus flower shape. The nine doors of the Lotus Temple open onto a central hall, capable of holding up to 2,500 people. The structure is surrounded by nine ponds and gardens, which help ventilate the building and maintain a serene atmosphere. The use of natural light is a key feature of its design. The structure is made of white marble from Penteli mountain in Greece, the very same from which many ancient monuments and other Baháʼí Houses of Worship are built.",
    funFacts: "The Lotus Temple is open to all, regardless of religion or any other qualification. It's one of only seven major Baháʼí temples in the world. The number nine is significant in the Baháʼí faith, representing completeness and perfection, which is reflected in the temple's nine sides and ponds. The marble for the temple was sourced from the same quarries in Greece as the ancient Parthenon. There are no sermons or ritualistic ceremonies practiced inside. The chief architect, Fariborz Sahba, took 10 years to design the temple. The temple property covers 26 acres.",
    location: { lat: 28.5535, lng: 77.2588 },
    modelPlaceholder: LotusTemple(),
    image: findImage("monument-lotus-temple"),
    multilingual: {
      hi: {
        name: "कमल मंदिर",
        summary: "एक बहाई उपासना मंदिर जो दिसंबर 1986 में समर्पित किया गया था। यह अपने फूल जैसे आकार के लिए प्रसिद्ध है।",
        history: "ईरानी वास्तुकार फ़रीबोर्ज़ सहबा द्वारा डिज़ाइन किया गया और 1986 में पूरा हुआ। अपने उद्घाटन के बाद से, यह दुनिया में सबसे अधिक देखी जाने वाली इमारतों में से एक बन गया है, जो सभी धर्मों और पृष्ठभूमियों के लाखों लोगों को आकर्षित करता है। इसने अपने अनूठे डिज़ाइन के लिए कई वास्तुशिल्प पुरस्कार जीते हैं।",
        architecture: "यह इमारत 27 स्वतंत्र संगमरमर से ढकी 'पंखुड़ियों' से बनी है, जो तीन के समूहों में व्यवस्थित होकर नौ भुजाएँ बनाती हैं। कमल मंदिर के नौ दरवाजे एक केंद्रीय हॉल में खुलते हैं, जिसमें 2,500 लोग बैठ सकते हैं। यह संरचना नौ तालाबों और बगीचों से घिरी हुई है।",
        funFacts: "कमल मंदिर धर्म या किसी अन्य योग्यता की परवाह किए बिना सभी के लिए खुला है। यह दुनिया के केवल सात प्रमुख बहाई मंदिरों में से एक है। बहाई धर्म में नौ नंबर का बहुत महत्व है, जो पूर्णता और सिद्धता का प्रतिनिधित्व करता है, जो मंदिर के नौ पक्षों और तालाबों में परिलक्षित होता है।",
      },
    },
  },
  {
    id: "charminar",
    name: "Charminar",
    summary: "A monument and mosque located in Hyderabad, Telangana, India. Constructed in 1591, it is a global icon of Hyderabad.",
    history: "Built in 1591 by Muhammad Quli Qutb Shah, the fifth ruler of the Qutb Shahi dynasty. He built the monument to celebrate the end of a deadly plague and prayed for the end of the epidemic. The city of Hyderabad was designed around the Charminar, with the monument at its center, marking the intersection of the historical trade routes. The construction was completed in 1592. The monument is located on the east bank of Musi river. To the west lies the Laad Bazaar, and to the southwest lies the richly ornamented granite Makkah Masjid.",
    architecture:
      "An exquisite example of Indo-Islamic architecture with Persian influences. The structure is made of granite and lime-mortar. It is a square structure with each side 20 meters long, with four grand arches each facing a fundamental direction. At each corner stands an exquisitely shaped minaret, 56 meters high, with a double balcony. Each minaret has 149 winding steps leading to the top. The Charminar is a square structure with each side 20 meters (approximately 66 feet) long, with four grand arches each facing a fundamental point that opens into four streets. At each corner stands an exquisitely shaped minaret, 56 meters (approximately 184 feet) high, with a double balcony. The minarets are crowned with a bulbous dome with dainty, petal-like designs at the base.",
    funFacts: "The number four is said to be heavily featured in the design of Charminar, as it was built to commemorate the fourth Caliph of Islam. There is a secret tunnel from Charminar to Golconda Fort, built as an escape route for the royal family in times of siege, though its existence is debated. The clock on the Charminar was added in 1889. There is a mosque on the top floor of the structure, which is the oldest in Hyderabad. The monument is said to have been built at the very center of the city, at the intersection of the historical trade routes that connect the markets of Golconda with the port city of Machilipatnam.",
    location: { lat: 17.3616, lng: 78.4747 },
    modelPlaceholder: Charminar(),
    image: findImage("monument-charminar"),
    multilingual: {
      hi: {
        name: "चारमीनार",
        summary: "भारत के तेलंगाना के हैदराबाद में स्थित एक स्मारक और मस्जिद। 1591 में निर्मित।",
        history: "1591 में कुतुब शाही वंश के पांचवें शासक मुहम्मद कुली कुतुब शाह द्वारा निर्मित। उन्होंने एक घातक प्लेग के अंत का जश्न मनाने के लिए स्मारक का निर्माण किया और महामारी के अंत के लिए प्रार्थना की। हैदराबाद शहर को चारमीनार के चारों ओर डिजाइन किया गया था।",
        architecture: "फारसी प्रभावों के साथ इंडो-इस्लामिक वास्तुकला का एक उत्कृष्ट उदाहरण। यह संरचना ग्रेनाइट और चूने-मोर्टार से बनी है। यह एक वर्गाकार संरचना है जिसकी प्रत्येक भुजा 20 मीटर लंबी है, जिसमें चार भव्य मेहराब हैं जो प्रत्येक एक मौलिक दिशा का सामना करते हैं। प्रत्येक कोने पर एक उत्कृष्ट आकार की मीनार है, जो 56 मीटर ऊंची है।",
        funFacts: "कहा जाता है कि चारमीनार के डिजाइन में चार नंबर को बहुत महत्व दिया गया है, क्योंकि इसे इस्लाम के चौथे खलीफा की याद में बनाया गया था। चारमीनार से गोलकोंडा किले तक एक गुप्त सुरंग है, जिसे घेराबंदी के समय शाही परिवार के लिए भागने के मार्ग के रूप में बनाया गया था। चारमीनार पर घड़ी 1889 में जोड़ी गई थी।",
      },
    },
  },
  {
    id: "hampi-chariot",
    name: "Hampi Chariot",
    summary: "A stone chariot located in the Vittala Temple complex in Hampi, a UNESCO World Heritage Site in Karnataka. It is an iconic symbol of Hampi.",
    history: "Built in the 16th century during the reign of King Krishnadevaraya of the Vijayanagara Empire. The Vittala Temple is dedicated to Lord Vishnu, and the chariot is a shrine to Garuda, the eagle mount of Vishnu. Hampi itself was the prosperous capital of the Vijayanagara Empire and a major center of trade and culture, before it was pillaged and abandoned in 1565 by the Deccan sultanates. The ruins of Hampi are a UNESCO World Heritage Site. The temple was built in the 15th century, during the reign of King Devaraya II, one of the rulers of the Vijayanagara Empire.",
    architecture: "It is a monolithic sculpture, meaning it was carved from a single piece of granite, though it appears to be constructed from multiple parts. The chariot is considered one of the most stunning examples of Dravidian architecture. The intricate carvings depict mythological scenes, floral motifs, and battle scenes. The craftsmanship is so fine that the joints in the stone are barely visible, giving it a seamless appearance. The chariot is actually a shrine, dedicated to Garuda, the official vehicle of Lord Vishnu. The base on which the chariot rests is a rectangular platform with carvings of the mythical battle scenes.",
    funFacts: "The wheels of the chariot were once capable of revolving, and visitors could actually turn them. Today, they have been cemented to avoid damage. The chariot is one of only three stone chariots in India, the others being in Konark, Odisha, and Mahabalipuram, Tamil Nadu. The chariot is featured on the Indian 50 rupee banknote. Hampi is also known as the 'city of ruins' and is a vast open-air museum with over 1,600 surviving remains. The Vittala Temple complex also features 'musical pillars' that produce musical notes when tapped.",
    location: { lat: 15.3350, lng: 76.4600 },
    modelPlaceholder: HampiChariot(),
    image: findImage("monument-hampi-chariot"),
    multilingual: {
      hi: {
        name: "हम्पी रथ",
        summary: "हम्पी में विट्ठल मंदिर परिसर में स्थित एक पत्थर का रथ, जो एक यूनेस्को विश्व धरोहर स्थल है।",
        history: "16वीं शताब्दी में विजयनगर साम्राज्य के राजा कृष्णदेवराय के शासनकाल के दौरान निर्मित। विट्ठल मंदिर भगवान विष्णु को समर्पित है, और रथ विष्णु के गरुड़ वाहन का एक मंदिर है। हम्पी स्वयं विजयनगर साम्राज्य की राजधानी और व्यापार का एक प्रमुख केंद्र था।",
        architecture: "यह एक अखंड मूर्ति है, जिसका अर्थ है कि इसे ग्रेनाइट के एक ही टुकड़े से उकेरा गया था। रथ को द्रविड़ वास्तुकला के सबसे आश्चर्यजनक उदाहरणों में से एक माना जाता है। जटिल नक्काशी पौराणिक दृश्यों और आकृतियों को दर्शाती है। शिल्प कौशल इतना बढ़िया है कि पत्थर के जोड़ मुश्किल से दिखाई देते हैं।",
        funFacts: "रथ के पहिये कभी घूमने में सक्षम थे, और आगंतुक वास्तव में उन्हें घुमा सकते थे। आज, क्षति से बचने के लिए उन्हें सीमेंट कर दिया गया है। यह रथ भारत के केवल तीन पत्थर के रथों में से एक है, अन्य कोणार्क, ओडिशा और महाबलीपुरम, तमिलनाडु में हैं। हम्पी को 'खंडहरों का शहर' भी कहा जाता है।",
      },
    },
  },
];
