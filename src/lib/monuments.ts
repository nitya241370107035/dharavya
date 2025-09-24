
import { PlaceHolderImages } from "./placeholder-images";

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
  modelPath: string;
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
  arPlacement?: 'floor' | 'wall';
};

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return {
    url: img?.imageUrl || "https://picsum.photos/seed/default/600/400",
    hint: img?.imageHint || "monument",
  };
};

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
    modelPath: "/models/taj_mahal-v1.glb",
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
    modelPath: "/models/lotus_temple-v1.glb",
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
    modelPath: "/models/charminar-v1.glb",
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
    modelPath: "/models/hampi_chariot_-_momento_of_honor-v1.glb",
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
    {
    id: "konark-sun-temple",
    name: "Konark Sun Temple",
    summary:
      "A 13th-century CE Sun temple at Konark on the coastline of Odisha, India. A UNESCO World Heritage Site, it is a monumental representation of the sun god Surya's chariot.",
    history:
      "Built in the 13th century by King Narasimhadeva I of the Eastern Ganga dynasty, the temple was conceived as a gigantic chariot for the sun god, Surya. The construction took over 12 years and involved 1,200 artisans. The temple was so grand that its magnetic vimana was said to draw ships ashore. It fell into disuse and was heavily damaged over the centuries, but its ruins remain a masterpiece of architecture.",
    architecture:
      "The temple is designed in the shape of a colossal chariot with 24 intricately carved stone wheels, each about 12 feet in diameter, and drawn by a set of seven horses. It is a classic example of Kalinga architecture. The temple is oriented to the east so that the first rays of the rising sun strike the main entrance. The carvings on the wheels and the temple walls depict scenes of daily life, mythological creatures, and intricate floral patterns.",
    funFacts:
      "The 24 wheels of the chariot are not just decorative; they are sundials that can be used to calculate time accurately to the minute. The seven horses represent the seven days of the week. The name 'Konark' is derived from the Sanskrit words 'Kona' (corner) and 'Arka' (sun). The temple is often referred to as the 'Black Pagoda' by European sailors, in contrast to the 'White Pagoda' of the Jagannath Temple in Puri.",
    location: { lat: 19.8876, lng: 86.0945 },
    modelPath: "/models/konark_sun_temple-v1.glb",
    image: findImage("monument-konark-sun-temple"),
    multilingual: {
      hi: {
        name: "कोणार्क सूर्य मंदिर",
        summary: "ओडिशा, भारत के तट पर कोणार्क में 13वीं शताब्दी का सूर्य मंदिर। यह सूर्य देव सूर्य के रथ का एक स्मारकीय प्रतिनिधित्व है।",
        history: "13वीं शताब्दी में पूर्वी गंगा राजवंश के राजा नरसिंहदेव प्रथम द्वारा निर्मित, मंदिर की कल्पना सूर्य देव, सूर्य के लिए एक विशाल रथ के रूप में की गई थी। निर्माण में 12 साल लगे और इसमें 1,200 कारीगर शामिल थे।",
        architecture: "मंदिर को एक विशाल रथ के आकार में डिजाइन किया गया है जिसमें 24 जटिल रूप से नक्काशीदार पत्थर के पहिये हैं, प्रत्येक का व्यास लगभग 12 फीट है, और इसे सात घोड़ों के एक सेट द्वारा खींचा जाता है।",
        funFacts: "रथ के 24 पहिये केवल सजावटी नहीं हैं; वे धूपघड़ी हैं जिनका उपयोग मिनट तक सटीक रूप से समय की गणना करने के लिए किया जा सकता है। सात घोड़े सप्ताह के सात दिनों का प्रतिनिधित्व करते हैं।",
      },
    },
  },
  {
    id: "adalaj-rudabai-vav",
    name: "Adalaj Rudabai Vav",
    summary: "A stepwell in the village of Adalaj, close to Ahmedabad city and in Gandhinagar district in the Indian state of Gujarat.",
    history: "The Adalaj stepwell was built in 1498 by Rudabai, the queen of Rana Veer Singh. According to legend, after her husband was killed in battle, the invading king, Mahmud Begada, proposed to marry her. She agreed on the condition that he first complete the stepwell her husband had started. After the magnificent structure was finished, Queen Rudabai ended her life by jumping into the well, transforming it into a memorial of her sacrifice and love.",
    architecture: "An exquisite example of Indo-Islamic architecture, the stepwell is five stories deep and octagonal in plan at the top. It is intricately carved with floral and geometric patterns, as well as figures of deities and mythological scenes. The structure was designed to provide access to water while also serving as a cool, shaded resting place for travelers and locals. The temperature inside is noticeably cooler than the outside.",
    funFacts: "The stepwell is one of the few in Gujarat with three entrance staircases. The walls are covered in carvings of daily life, such as women churning butter, as well as cosmic symbolism. It is believed that the sunlight does not touch the steps of the well for any significant period during the day, keeping the water cool.",
    location: { lat: 23.1673, lng: 72.5796 },
    modelPath: "/models/adalaj_stepwell-v1.glb",
    image: findImage("monument-adalaj-rudabai-vav"),
    multilingual: { hi: { name: "अडलाज रुदाबाई वाव", summary: "अहमदाबाद शहर के पास, गुजरात राज्य के गांधीनगर जिले में, अडलाज गाँव में एक बावड़ी।", history: "बावड़ी का निर्माण 1498 में राणा वीर सिंह की पत्नी रानी रुदाबाई ने उनकी याद में करवाया था।", architecture: "यह भारतीय वास्तुकला का एक उदाहरण है, जिसमें जटिल नक्काशी और पांच मंजिलें हैं।", funFacts: "यह भारत की सबसे खूबसूरत बावड़ियों में से एक है।" } },
    arPlacement: "wall",
  },
  {
    id: "adalaj-stepwell",
    name: "Adalaj Stepwell",
    summary: "Another view of the stepwell in the village of Adalaj, Gujarat.",
    history: "Built in 1498 by Queen Rudabai, this stepwell, or 'vav', was a vital source of water in a semi-arid region. It also served as a spiritual sanctuary and a gathering place for the community, particularly women. The construction beautifully blends utilitarian function with artistic and religious motifs.",
    architecture: "The structure is a classic example of Solanki architectural style. It descends five stories, with a unique octagonal landing at the top. The pillars, walls, and platforms are adorned with intricate carvings depicting Hindu and Jain symbolism, including the 'tree of life' (kalpavriksha) and scenes from mythology. The entire structure is aligned along a north-south axis.",
    funFacts: "The temperature inside the stepwell is said to be about 5-6 degrees cooler than the outside air, providing natural air conditioning. Look closely at the carvings and you can find depictions of the nine planets (navagraha). The stepwell was designed to be a cultural hub, where people could rest, socialize, and escape the intense summer heat.",
    location: { lat: 23.1673, lng: 72.5796 },
    modelPath: "/models/adalaj_stepwell-v1.glb",
    image: findImage("monument-adalaj-stepwell"),
    multilingual: { hi: { name: "अडलाज बावड़ी", summary: "अडलाज, गुजरात के गाँव में बावड़ी का एक और दृश्य।", history: "1498 में निर्मित, यह यात्रियों और तीर्थयात्रियों के लिए एक विश्राम स्थल के रूप में कार्य करता था।", architecture: "बावड़ी के शीर्ष पर एक अद्वितीय अष्टकोणीय संरचना है।", funFacts: "कहा जाता है कि बावड़ी के अंदर का तापमान बाहर की तुलना में लगभग 5 डिग्री कम है।" } },
    arPlacement: "wall",
  },
  {
    id: "bada-bagh-cenotaph",
    name: "Bada Bagh Cenotaph",
    summary: "A garden complex with cenotaphs of the Maharajas of Jaisalmer state in Rajasthan.",
    history: "The tradition of Bada Bagh started in the 16th century with the construction of a cenotaph for Maharaja Jai Singh II. Following his death, his son Lunkaran commissioned a garden and a memorial chhatri (cenotaph) for his father. This began a tradition where each subsequent ruler of the Bhatti dynasty had a cenotaph erected here in their memory, making it a royal necropolis.",
    architecture: "The cenotaphs, or chhatris, are made of golden-yellow Jaisalmer sandstone. They feature intricately carved domes supported by pillars, reflecting a blend of Rajput and Mughal architectural styles. Each chhatri has a unique carving on the ceiling and a stone slab with inscriptions about the ruler it commemorates. They are not tombs, as the rulers were cremated, but memorials.",
    funFacts: "Bada Bagh means 'Big Garden' in Hindi, though the garden itself is no longer the main attraction. The location is on a hill, making the cenotaphs particularly stunning against the sunrise or sunset. The design of each cenotaph often reflects the status and reign of the Maharaja it honors.",
    location: { lat: 26.9458, lng: 70.8943 },
    modelPath: "/models/bada_bagh_cenotaph-v1.glb",
    image: findImage("monument-bada-bagh-cenotaph"),
    multilingual: { hi: { name: "बड़ा बाग सेनोटाफ", summary: "राजस्थान में जैसलमेर राज्य के महाराजाओं के सेनोटाफ के साथ एक उद्यान परिसर।", history: "पहला सेनोटाफ 16वीं शताब्दी में जय सिंह द्वितीय के लिए बनाया गया था।", architecture: "सेनोटाफ पीले बलुआ पत्थर से बने हैं और इनमें जटिल रूप से नक्काशीदार छतरियां (गुंबद) हैं।", funFacts: "बड़ा बाग का अर्थ हिंदी में 'बड़ा बगीचा' है।" } },
    arPlacement: "wall",
  },
  {
    id: "ellora-caves",
    name: "Ellora Caves",
    summary: "A UNESCO World Heritage Site located in the Aurangabad district of Maharashtra, India.",
    history: "It is one of the largest rock-cut monastery-temple cave complexes in the world, featuring Hindu, Buddhist and Jain monuments, and artwork, dating from the 600–1000 CE period. These caves were built by various guilds from the region, under the patronage of different dynasties including the Rashtrakutas and the Yadavas, showcasing a period of religious harmony.",
    architecture: "The Kailasa temple (Cave 16) is the largest single monolithic rock excavation in the world, carved from a single rock. The complex includes 12 Buddhist caves, 17 Hindu caves, and 5 Jain caves, each with its own distinct character. The carving was done from the top down, a remarkable feat of engineering and artistry.",
    funFacts: "There are over 100 caves at the site, all excavated from the basalt cliffs in the Charanandri Hills, but only 34 are open to the public. It's estimated that the construction of the Kailasa temple involved the removal of 200,000 tonnes of rock. The caves demonstrate a unique coexistence of three major Indian religions.",
    location: { lat: 20.0256, lng: 75.1780 },
    modelPath: "/models/ellora_caves__india-v1.glb",
    image: findImage("monument-ellora-caves"),
    multilingual: { hi: { name: "एलोरा गुफाएं", summary: "महाराष्ट्र, भारत के औरंगाबाद जिले में स्थित एक यूनेस्को विश्व धरोहर स्थल।", history: "यह दुनिया के सबसे बड़े रॉक-कट मठ-मंदिर गुफा परिसरों में से एक है, जिसमें 600-1000 ईस्वी काल के हिंदू, बौद्ध और जैन स्मारक और कलाकृतियां हैं।", architecture: "कैलाश मंदिर (गुफा 16) दुनिया में सबसे बड़ी एकल अखंड रॉक खुदाई है।", funFacts: "इस स्थल पर 100 से अधिक गुफाएं हैं, सभी चरणानंद्री पहाड़ियों में बेसाल्ट चट्टानों से खोदी गई हैं, जिनमें से 34 जनता के लिए खुली हैं।" } },
  },
  {
    id: "humayans-tomb",
    name: "Humayun's Tomb",
    summary: "The tomb of the Mughal Emperor Humayun in Delhi, India.",
    history: "The tomb was commissioned by Humayun's first wife and chief consort, Empress Bega Begum, in 1558, and designed by Mirak Mirza Ghiyas and his son, Sayyid Muhammad, Persian architects chosen by her. Completed in 1572, this tomb was a revolutionary architectural achievement and set a precedent for later Mughal monuments, most notably the Taj Mahal.",
    architecture: "It was the first garden-tomb on the Indian subcontinent. The complex is a perfect example of Charbagh (a four-quadrant garden) with the tomb in the center. The mausoleum is built of red sandstone with white marble double domes. This style of tomb was the first of its kind in India and became a hallmark of Mughal architecture.",
    funFacts: "It was the first structure to use red sandstone at such a scale. The complex houses the graves of over 150 Mughal family members, earning it the nickname 'Dormitory of the Mughals'. It was declared a UNESCO World Heritage site in 1993.",
    location: { lat: 28.5933, lng: 77.2507 },
    modelPath: "/models/humayans_tomb_delhi_india-v1.glb",
    image: findImage("monument-humayans-tomb"),
    multilingual: { hi: { name: "हुमायूँ का मकबरा", summary: "दिल्ली, भारत में मुगल सम्राट हुमायूँ का मकबरा।", history: "मकबरा हुमायूँ की पहली पत्नी और मुख्य पत्नी, महारानी बेगा बेगम द्वारा 1558 में बनवाया गया था, और उनके द्वारा चुने गए फारसी वास्तुकारों, मीरक मिर्जा गियास और उनके बेटे, सैय्यद मुहम्मद द्वारा डिजाइन किया गया था।", architecture: "यह भारतीय उपमहाद्वीप पर पहला उद्यान-मकबरा था, और यह निजामुद्दीन पूर्व, दिल्ली, भारत में स्थित है, जो दीना-पनाह गढ़ के करीब है, जिसे पुराना किला भी कहा जाता है।", funFacts: "यह इस पैमाने पर लाल बलुआ पत्थर का उपयोग करने वाली पहली संरचना थी।" } },
  },
  {
    id: "qutub-minar",
    name: "Qutub Minar",
    summary: "A minaret and 'victory tower' that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of Delhi, India.",
    history: "Its construction was started in 1192 by Qutb-ud-din Aibak, founder of the Delhi Sultanate, and was continued by his successors. The minaret was built to celebrate the victory of Mohammed Ghori over the Rajput king, Prithviraj Chauhan. Different rulers added stories to the tower over the centuries.",
    architecture: "The tower is 73 metres (239.5 feet) tall, and has five tapering storeys, with a base diameter of 14.3 metres, reducing to 2.7 metres at the top. The first three storeys are made of red sandstone; the fourth and fifth storeys are of marble and sandstone. The balconies are intricately carved and supported by stalactite-braced brackets.",
    funFacts: "The Iron Pillar in the courtyard of the Quwwat-ul-Islam Mosque, part of the complex, has not rusted after more than 1,600 years. The tower is tilted slightly, but this is believed to be due to settling over time rather than a construction flaw. It is the tallest brick minaret in the world.",
    location: { lat: 28.5245, lng: 77.1855 },
    modelPath: "/models/qutubminar-v1.glb",
    image: findImage("monument-qutub-minar"),
    multilingual: { hi: { name: "कुतुब मीनार", summary: "दिल्ली, भारत के महरौली क्षेत्र में कुतुब परिसर का हिस्सा बनने वाली एक मीनार और 'विजय टॉवर', जो यूनेस्को की विश्व धरोहर स्थल है।", history: "इसका निर्माण 1192 में दिल्ली सल्तनत के संस्थापक कुतुब-उद-दीन ऐबक द्वारा शुरू किया गया था।", architecture: "टॉवर 73 मीटर (239.5 फीट) लंबा है, और इसमें पांच पतली मंजिलें हैं।", funFacts: "आंगन में लोहे का स्तंभ 1,600 से अधिक वर्षों के बाद भी जंग नहीं लगा है।" } },
  },
  {
    id: 'ashapura-mata-stepwell',
    name: 'Ashapura Mata Stepwell',
    summary: 'An ancient stepwell located in Ahmedabad, Gujarat, dedicated to the goddess Ashapura.',
    history: 'This stepwell, also known as the Ashapura Mata ni Vav, is a centuries-old water source and a place of worship. Believed to have been constructed during the Solanki dynasty, it showcases the intricate architectural style of Gujarat\'s stepwells and served as a crucial community hub.',
    architecture: 'The stepwell is several stories deep, with ornate carvings, columns, and platforms. It is designed to provide access to the water level and offer a cool resting place. The walls are adorned with sculptures of deities and mythological figures, reflecting the religious significance of the structure.',
    funFacts: 'Stepwells like this were important social and religious centers, especially for women, in ancient India. They were not just for collecting water, but also for socializing and celebrating festivals. The intricate carvings served as a form of visual storytelling.',
    location: { lat: 23.0225, lng: 72.5714 },
    modelPath: '/models/ashapura_mata_stepwell_ahmedabad_india-v1.glb',
    image: findImage('monument-ashapura-mata-stepwell'),
    multilingual: {
      hi: {
        name: 'आशापुरा माता बावड़ी',
        summary: 'अहमदाबाद, गुजरात में स्थित एक प्राचीन बावड़ी, जो देवी आशापुरा को समर्पित है।',
        history: 'यह बावड़ी, जिसे आशापुरा माता नी वाव के नाम से भी जाना जाता है, एक सदियों पुराना जल स्रोत और पूजा स्थल है। यह गुजरात की बावड़ियों की जटिल स्थापत्य शैली को प्रदर्शित करता है।',
        architecture: 'यह बावड़ी कई मंजिल गहरी है, जिसमें अलंकृत नक्काशी, स्तंभ और चबूतरे हैं। इसे जल स्तर तक पहुंच प्रदान करने और एक ठंडा विश्राम स्थल प्रदान करने के लिए डिज़ाइन किया गया है।',
        funFacts: 'प्राचीन भारत में इस तरह की बावड़ियाँ महत्वपूर्ण सामाजिक और धार्मिक केंद्र थीं, खासकर महिलाओं के लिए।',
      },
    },
    arPlacement: "wall",
  },
  {
    id: 'jagannath-puri-temple',
    name: 'Jagannath Puri Temple',
    summary: 'An important Hindu temple dedicated to Jagannath, a form of Vishnu, in Puri in the state of Odisha.',
    history: 'The temple is an important pilgrimage destination and is one of the Char Dham pilgrimage sites that a Hindu is expected to make in their lifetime. The current temple structure was built in the 12th century by King Anantavarman Chodaganga Deva of the Eastern Ganga dynasty.',
    architecture: 'The temple complex covers over 400,000 square feet and is surrounded by a high fortified wall. It is a classic example of Kalinga architecture, with a main temple tower that soars to 214 feet. The complex contains at least 120 temples and shrines.',
    funFacts: 'The flag atop the temple dome is changed every day without fail, and it is said to always flap in the opposite direction of the wind. The temple\'s kitchen (Ananda Bazar) is one of the largest in the world, capable of feeding thousands of devotees daily using only earthen pots and fire.',
    location: { lat: 19.8049, lng: 85.8183 },
    modelPath: '/models/jagannath_puri_temple_model-v1.glb',
    image: findImage('monument-jagannath-puri-temple'),
    multilingual: {
      hi: {
        name: 'जगन्नाथ पुरी मंदिर',
        summary: 'ओडिशा राज्य के पुरी में भगवान विष्णु के एक रूप जगन्नाथ को समर्पित एक महत्वपूर्ण हिंदू मंदिर।',
        history: 'यह मंदिर एक महत्वपूर्ण तीर्थ स्थल है और चार धाम तीर्थ स्थलों में से एक है जिसे एक हिंदू से अपने जीवनकाल में करने की उम्मीद की जाती है।',
        architecture: 'मंदिर परिसर 400,000 वर्ग फुट से अधिक में फैला हुआ है और एक ऊंची किलेबंद दीवार से घिरा हुआ है। यह कलिंग वास्तुकला का एक उत्कृष्ट उदाहरण है।',
        funFacts: 'मंदिर के गुंबद के ऊपर का झंडा हर दिन बिना चूके बदला जाता है। मंदिर की रसोई दुनिया की सबसे बड़ी रसोइयों में से एक है।',
      },
    },
  },
  {
    id: 'jethabhai-ni-vav',
    name: 'Jethabhai ni Vav',
    summary: 'An ornate stepwell located in Isanpur, Ahmedabad, known for its intricate stone carvings.',
    history: 'Built in the mid-19th century by the wealthy businessman Jethabhai, it is one of the more recent examples of the stepwell tradition in Gujarat. It was constructed as a philanthropic act to provide water to the community during times of drought.',
    architecture: 'The stepwell has multiple levels connected by stairs, with pavilions and columns adorned with detailed carvings of deities, animals, and floral patterns. It blends traditional stepwell design with European architectural influences, which can be seen in some of the decorative motifs.',
    funFacts: 'Unlike many older, purely religious stepwells, Jethabhai ni Vav features a more eclectic mix of carvings, reflecting the cosmopolitan culture of 19th-century Ahmedabad. It is a testament to the enduring importance of water architecture in the region even in more modern times.',
    location: { lat: 22.9846, lng: 72.6053 },
    modelPath: '/models/jethabai_ni_vav-v1.glb',
    image: findImage('monument-jethabhai-ni-vav'),
    multilingual: {
      hi: {
        name: 'जेठाभाई नी वाव',
        summary: 'ईसानपुर, अहमदाबाद में स्थित एक अलंकृत बावड़ी, जो अपनी जटिल पत्थर की नक्काशी के लिए जानी जाती है।',
        history: '19वीं शताब्दी में निर्मित, यह गुजरात में बावड़ी परंपरा के हालिया उदाहरणों में से एक है, फिर भी इसमें क्लासिक वास्तुशिल्प तत्व बरकरार हैं।',
        architecture: 'बावड़ी में सीढ़ियों से जुड़े कई स्तर हैं, जिसमें देवी-देवताओं, जानवरों और फूलों के पैटर्न की विस्तृत नक्काशी से सजे मंडप और स्तंभ हैं।',
        funFacts: 'कई पुरानी बावड़ियों के विपरीत, जेठाभाई नी वाव पत्थर के अलावा ईंट और चूने के गारे का उपयोग करके बनाया गया था।',
      },
    },
    arPlacement: "wall",
  },
  {
    id: 'modhera-sun-temple',
    name: 'Modhera Sun Temple',
    summary: 'A temple dedicated to the Hindu Sun-God, Surya, located on the bank of the river Pushpavati, in Modhera, Gujarat.',
    history: 'It was built after 1026-27 CE during the reign of Bhima I of the Chaulukya dynasty. The temple was partially destroyed during the invasions of Mahmud of Ghazni but remains a spectacular example of temple architecture.',
    architecture: 'The temple complex is built in the Maru-Gurjara style (Chaulukya style). It has three main components: the Gudhamandapa (shrine hall), the Sabhamandapa (assembly hall), and the Kunda (a rectangular stepwell known as Ramakunda), which contains 108 shrines to various gods and demigods.',
    funFacts: 'The temple is designed so that the first rays of the rising sun at the equinox would fall on the image of Surya, which was once housed in the main shrine. No worship is offered here now; it is a protected monument. The Sabhamandapa has 52 intricately carved pillars, representing the 52 weeks of the year.',
    location: { lat: 23.5843, lng: 72.1337 },
    modelPath: '/models/modhera_sun_temple_india-v1.glb',
    image: findImage('monument-modhera-sun-temple'),
    multilingual: {
      hi: {
        name: 'मोढेरा सूर्य मंदिर',
        summary: 'गुजरात के मोढेरा में पुष्पावती नदी के तट पर स्थित हिंदू सूर्य-देवता, सूर्य को समर्पित एक मंदिर।',
        history: 'इसका निर्माण 1026-27 ईस्वी के बाद चौलुक्य वंश के भीम प्रथम के शासनकाल के दौरान किया गया था। मंदिर को गजनी के महमूद ने लूटा था।',
        architecture: 'मंदिर परिसर मारू-गुर्जर शैली (चौलुक्य शैली) में बनाया गया है। इसके तीन मुख्य घटक हैं: गुढ़मंडप (मुख्य हॉल), सभामंडप (सभा हॉल), और कुंड (जलाशय)।',
        funFacts: 'मंदिर को इस तरह से डिजाइन किया गया है कि विषुव पर सूर्य की पहली किरणें सूर्य की छवि पर पड़ें। अब यहां कोई पूजा नहीं की जाती है।',
      },
    },
    arPlacement: "wall",
  },
  {
    id: 'neemrana-stepwell',
    name: 'Neemrana Stepwell',
    summary: 'A large and ancient nine-storey stepwell near the Neemrana Fort-Palace in Rajasthan.',
    history: 'This stepwell, dating back to the 18th century, is a historic structure that provided water and a cool resting place for travelers and locals in the arid region of Rajasthan. It reflects the importance of water conservation in the desert state.',
    architecture: 'A magnificent example of traditional Rajput architecture, this deep stepwell descends nine stories into the earth, with a series of steps and landings. The structure is entirely subterranean and creates a striking geometric pattern when viewed from above.',
    funFacts: 'The stepwell is one of the deepest and largest of its kind in India, showcasing the advanced engineering of its time. Its depth allowed access to water even when the water table was very low. Today, it is a popular spot for photographers and history enthusiasts.',
    location: { lat: 27.9969, lng: 76.3863 },
    modelPath: '/models/neemrana_stepwell_bottom-v1.glb',
    image: findImage('monument-neemrana-stepwell'),
    multilingual: {
      hi: {
        name: 'नीमराना बावड़ी',
        summary: 'राजस्थान में नीमराना फोर्ट-पैलेस के पास एक बड़ी और प्राचीन नौ मंजिला बावड़ी।',
        history: 'यह बावड़ी एक ऐतिहासिक संरचना है जो राजस्थान के शुष्क क्षेत्र में यात्रियों और स्थानीय लोगों के लिए पानी और एक ठंडा विश्राम स्थल प्रदान करती थी।',
        architecture: 'पारंपरिक राजपूत वास्तुकला का एक शानदार उदाहरण, यह गहरी बावड़ी नौ मंजिला नीचे उतरती है, जिसमें सीढ़ियों और चबूतरों की एक श्रृंखला है।',
        funFacts: 'यह बावड़ी भारत में अपनी तरह की सबसे गहरी और सबसे बड़ी बावड़ियों में से एक है, जो अपने समय की उन्नत इंजीनियरिंग को प्रदर्शित करती है।',
      },
    },
    arPlacement: "wall",
  },
  {
    id: 'rajon-ki-baoli',
    name: 'Rajon Ki Baoli',
    summary: 'A famous stepwell in Mehrauli Archaeological Park, Delhi, known for its grand scale and architecture.',
    history: 'Believed to have been built in 1516 by Daulat Khan, an administrator during the reign of Sikandar Lodi, it was used by masons (rajons), hence the name. It is a fine example of the architectural style of the Lodi dynasty.',
    architecture: 'The stepwell has four levels, with steps leading down to the water. It is known for its series of arches and a mosque and tomb are also part of the complex. The design is symmetrical and creates a sense of grandeur and depth.',
    funFacts: 'It is considered a hidden gem in Delhi, offering a peaceful retreat from the city\'s hustle and bustle. The water level in the baoli rises and falls with the seasons. The presence of a mosque and tomb indicates it was a place of both spiritual and communal importance.',
    location: { lat: 28.5195, lng: 77.1865 },
    modelPath: '/models/rajon_ki_baoli_stepwell_delhi-v1.glb',
    image: findImage('monument-rajon-ki-baoli'),
    multilingual: {
      hi: {
        name: 'राजों की बावली',
        summary: 'महरौली पुरातत्व पार्क, दिल्ली में एक प्रसिद्ध बावड़ी, जो अपने भव्य पैमाने और वास्तुकला के लिए जानी जाती है।',
        history: 'माना जाता है कि इसे 1516 में सिकंदर लोदी के शासनकाल के दौरान एक प्रशासक दौलत खान ने बनवाया था, इसका इस्तेमाल राजमिस्त्रियों (राजों) द्वारा किया जाता था, इसलिए इसका नाम यह पड़ा।',
        architecture: 'बावड़ी में चार स्तर हैं, जिसमें पानी तक जाने के लिए सीढ़ियाँ हैं। यह अपनी मेहराबों की श्रृंखला के लिए जानी जाती है और एक मस्जिद और मकबरा भी इस परिसर का हिस्सा हैं।',
        funFacts: 'इसे दिल्ली में एक छिपा हुआ रत्न माना जाता है, जो शहर की हलचल से एक शांतिपूर्ण वापसी प्रदान करता है।',
      },
    },
    arPlacement: "wall",
  },
  {
    id: 'uthirakosamangai-temple',
    name: 'Uthirakosamangai Temple',
    summary: 'An ancient Shiva temple in the Ramanathapuram district of Tamil Nadu, famous for its life-sized emerald Nataraja statue.',
    history: 'The temple is believed to have been in existence for over 3,000 years, with mentions in ancient Tamil literature. It is one of the most revered Shiva temples in South India. Legends say that Lord Shiva transferred the secrets of the Vedas to Parvati at this location.',
    architecture: 'The temple showcases classic Dravidian architecture with a towering gopuram (gateway tower), intricate carvings, and a large temple tank. The temple is built around a sacred, ancient Ilanthai tree, which is considered a manifestation of the divine.',
    funFacts: 'The temple houses a rare, five-foot-tall statue of Nataraja (the dancing form of Shiva) carved from a single emerald. This idol is kept coated in sandalwood paste for most of the year and is only revealed for one day during the Arudra Darisanam festival.',
    location: { lat: 9.3242, lng: 78.6833 },
    modelPath: '/models/uthirakosamangai_temple_india.glb',
    image: findImage('monument-uthirakosamangai-temple'),
    multilingual: {
      hi: {
        name: 'उत्तरकोसमंगई मंदिर',
        summary: 'तमिलनाडु के रामनाथपुरम जिले में एक प्राचीन शिव मंदिर, जो अपनी आदमकद पन्ने की नटराज प्रतिमा के लिए प्रसिद्ध है।',
        history: 'माना जाता है कि यह मंदिर 3,000 से अधिक वर्षों से अस्तित्व में है, जिसका उल्लेख प्राचीन तमिल साहित्य में मिलता है। यह दक्षिण भारत के सबसे प्रतिष्ठित शिव मंदिरों में से एक है।',
        architecture: 'मंदिर क्लासिक द्रविड़ वास्तुकला को प्रदर्शित करता है जिसमें एक ऊंचा गोपुरम (प्रवेश द्वार टॉवर), जटिल नक्काशी और एक बड़ा मंदिर टैंक है।',
        funFacts: 'मंदिर में एक ही पन्ने से उकेरी गई नटराज (शिव का नृत्य रूप) की एक दुर्लभ, पांच फुट ऊंची प्रतिमा है। इस मूर्ति को साल के अधिकांश समय चंदन के लेप से ढक कर रखा जाता है।',
      },
    },
  }
];

    