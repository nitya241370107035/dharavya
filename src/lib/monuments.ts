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
  modelPlaceholder: string;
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

export const monuments: Monument[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    summary:
      "An ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra.",
    history:
      "Commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",
    architecture:
      "The Taj Mahal is an exemplary piece of Mughal architecture, combining elements from Persian, Indian, and Islamic architectural styles.",
    funFacts: "The colour of the Taj Mahal changes depending on the time of day.",
    location: { lat: 27.1751, lng: 78.0421 },
    modelPlaceholder: "taj_mahal.glb",
    image: findImage("monument-taj-mahal"),
    multilingual: {
      hi: {
        name: "ताज महल",
        summary: "आगरा शहर में यमुना नदी के दक्षिणी तट पर एक हाथीदांत-सफेद संगमरमर का मकबरा।",
        history: "1632 में मुगल सम्राट शाहजहाँ द्वारा अपनी पसंदीदा पत्नी मुमताज महल के मकबरे के लिए बनवाया गया था।",
        architecture: "ताजमहल मुगल वास्तुकला का एक अनुकरणीय नमूना है, जिसमें फारसी, भारतीय और इस्लामी वास्तुकला शैलियों के तत्व शामिल हैं।",
        funFacts: "ताजमहल का रंग दिन के समय के आधार पर बदलता है।",
      },
    },
  },
  {
    id: "lotus-temple",
    name: "Lotus Temple",
    summary: "A Baháʼí House of Worship that was dedicated in December 1986. Notable for its flowerlike shape.",
    history:
      "Designed by Iranian architect Fariborz Sahba and completed in 1986. It has won numerous architectural awards.",
    architecture:
      "Composed of 27 free-standing marble-clad 'petals' arranged in clusters of three to form nine sides.",
    funFacts: "The Lotus Temple is open to all, regardless of religion or any other qualification.",
    location: { lat: 28.5535, lng: 77.2588 },
    modelPlaceholder: "lotus_temple.glb",
    image: findImage("monument-lotus-temple"),
    multilingual: {
      hi: {
        name: "कमल मंदिर",
        summary: "एक बहाई उपासना मंदिर जो दिसंबर 1986 में समर्पित किया गया था। यह अपने फूल जैसे आकार के लिए प्रसिद्ध है।",
        history: "ईरानी वास्तुकार फ़रीबोर्ज़ सहबा द्वारा डिज़ाइन किया गया और 1986 में पूरा हुआ। इसने कई वास्तुशिल्प पुरस्कार जीते हैं।",
        architecture: "इसमें 27 स्वतंत्र संगमरमर-पहने 'पंखुड़ियां' हैं जो नौ भुजाओं को बनाने के लिए तीन के समूहों में व्यवस्थित हैं।",
        funFacts: "कमल मंदिर धर्म या किसी अन्य योग्यता की परवाह किए बिना सभी के लिए खुला है।",
      },
    },
  },
  {
    id: "charminar",
    name: "Charminar",
    summary: "A monument and mosque located in Hyderabad, Telangana, India. Constructed in 1591.",
    history: "Built by Muhammad Quli Qutb Shah to celebrate the end of a deadly plague.",
    architecture: "An exquisite example of Indo-Islamic architecture with Persian influences.",
    funFacts: "There is a secret tunnel from Charminar to Golconda Fort, built as an escape route.",
    location: { lat: 17.3616, lng: 78.4747 },
    modelPlaceholder: "charminar.glb",
    image: findImage("monument-charminar"),
    multilingual: {
      hi: {
        name: "चारमीनार",
        summary: "भारत के तेलंगाना के हैदराबाद में स्थित एक स्मारक और मस्जिद। 1591 में निर्मित।",
        history: "एक घातक प्लेग के अंत का जश्न मनाने के लिए मुहम्मद कुली कुतुब शाह द्वारा निर्मित।",
        architecture: "फारसी प्रभावों के साथ इंडो-इस्लामिक वास्तुकला का एक उत्कृष्ट उदाहरण।",
        funFacts: "चारमीनार से गोलकुंडा किले तक एक गुप्त सुरंग है, जिसे भागने के मार्ग के रूप में बनाया गया था।",
      },
    },
  },
  {
    id: "hampi-chariot",
    name: "Hampi Chariot",
    summary: "A stone chariot located in the Vittala Temple complex in Hampi, a UNESCO World Heritage Site.",
    history: "Built in the 16th century by King Krishnadevaraya of the Vijayanagara Empire.",
    architecture: "It is a monolithic sculpture, carved out of a single granite rock, representing Garuda.",
    funFacts: "The wheels of the chariot were once capable of revolving.",
    location: { lat: 15.3350, lng: 76.4600 },
    modelPlaceholder: "hampi_chariot.glb",
    image: findImage("monument-hampi-chariot"),
    multilingual: {
      hi: {
        name: "हम्पी रथ",
        summary: "हम्पी में विट्ठल मंदिर परिसर में स्थित एक पत्थर का रथ, जो एक यूनेस्को विश्व धरोहर स्थल है।",
        history: "16वीं शताब्दी में विजयनगर साम्राज्य के राजा कृष्णदेवराय द्वारा निर्मित।",
        architecture: "यह एक अखंड मूर्ति है, जिसे एक ही ग्रेनाइट चट्टान से उकेरा गया है, जो गरुड़ का प्रतिनिधित्व करती है।",
        funFacts: "रथ के पहिये कभी घूमने में सक्षम थे।",
      },
    },
  },
];
