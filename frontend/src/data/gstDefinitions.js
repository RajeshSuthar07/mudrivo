// GST definitions for Mudrivo Assistant.
// General education only. GST rules and rates change, so always confirm on the official sites.
// `reviewed` is the month this entry was last written or checked by the Mudrivo author.

const GST_PORTAL = { label: 'GST Portal (gst.gov.in)', url: 'https://www.gst.gov.in/' };
const CBIC = { label: 'CBIC GST (cbic-gst.gov.in)', url: 'https://cbic-gst.gov.in/' };
const REVIEWED = '2026-12';

export const gstDefinitions = [
  {
    id: 'gst',
    term: 'GST',
    aliases: ['goods and services tax', 'goods & services tax'],
    category: 'GST',
    simple: 'GST (Goods and Services Tax) is the tax charged when goods or services are sold in India.',
    detail:
      'GST replaced many older central and state taxes from 1 July 2017. It is collected at each step of the supply chain, but businesses can claim back the GST they paid on purchases (see Input Tax Credit), so the real burden falls on the final consumer. GST has a dual structure: CGST and SGST for sales within a state, and IGST for sales between states.',
    example: 'A shop sells a pair of shoes for ₹1,000 plus 5% GST. The customer pays ₹1,050 and the shop passes ₹50 to the government (after adjusting any credit).',
    hindi:
      'GST (वस्तु एवं सेवा कर) भारत में वस्तुओं और सेवाओं की बिक्री पर लगने वाला कर है। यह 1 जुलाई 2017 से लागू है और इसने कई पुराने केंद्र और राज्य करों की जगह ली। राज्य के अंदर बिक्री पर CGST और SGST लगते हैं, और दूसरे राज्य में बिक्री पर IGST।',
    related: ['cgst', 'sgst', 'igst', 'itc', 'gst-registration'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'cgst',
    term: 'CGST',
    aliases: ['central gst', 'central goods and services tax'],
    category: 'GST',
    simple: 'CGST is the Central Government\'s half of GST on a sale made within one state.',
    detail:
      'For an intra-state supply, the total GST is split into two equal parts: CGST goes to the Central Government and SGST goes to the State Government. CGST is charged under the CGST Act, 2017. If total GST is 18%, CGST is 9%.',
    example: 'Selling goods worth ₹1,000 at 18% GST within Maharashtra: total GST ₹180, so CGST is ₹90 and SGST is ₹90.',
    hindi:
      'CGST (केंद्रीय GST) वह कर है जो राज्य के अंदर होने वाली बिक्री पर केंद्र सरकार को मिलता है। कुल GST का आधा हिस्सा CGST होता है और आधा SGST। अगर GST 18% है तो CGST 9% होगा।',
    related: ['sgst', 'igst', 'gst', 'place-of-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'sgst',
    term: 'SGST',
    aliases: ['state gst', 'state goods and services tax'],
    category: 'GST',
    simple: 'SGST is the State Government\'s half of GST on a sale made within one state.',
    detail:
      'SGST is collected by the state where the sale takes place and equals CGST in rate. CGST and SGST together make up the total GST on intra-state supplies. The difference between CGST and SGST is only who receives the money: CGST goes to the Centre, SGST goes to the state.',
    example: 'On a ₹2,000 bill at 12% GST (old rate) within Gujarat, SGST is 6% = ₹120 and CGST is also ₹120.',
    hindi:
      'SGST (राज्य GST) वह कर है जो राज्य के अंदर होने वाली बिक्री पर उस राज्य की सरकार को मिलता है। इसकी दर CGST के बराबर होती है। CGST केंद्र को जाता है और SGST राज्य को, यही दोनों में अंतर है।',
    related: ['cgst', 'igst', 'utgst', 'gst', 'place-of-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'igst',
    term: 'IGST',
    aliases: ['integrated gst', 'integrated goods and services tax'],
    category: 'GST',
    simple: 'IGST is the GST charged when goods or services move from one state to another (and on imports).',
    detail:
      'For an inter-state supply, one single tax called IGST is charged at the full GST rate. It is collected by the Central Government and the share belonging to the destination state is passed on to that state. Imports also attract IGST. IGST makes sure the state where the goods are finally consumed gets its share.',
    example: 'A seller in Delhi sells goods worth ₹1,000 to a buyer in Karnataka at 18% GST. The invoice shows IGST ₹180 (no CGST or SGST).',
    hindi:
      'IGST (एकीकृत GST) तब लगता है जब माल या सेवा एक राज्य से दूसरे राज्य में जाती है, और आयात पर भी। इसमें पूरा GST एक ही कर के रूप में लगता है, जो केंद्र सरकार वसूलती है और बाद में संबंधित राज्य को उसका हिस्सा देती है।',
    related: ['cgst', 'sgst', 'place-of-supply', 'zero-rated-supply', 'gst'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'utgst',
    term: 'UTGST',
    aliases: ['union territory gst', 'union territory goods and services tax'],
    category: 'GST',
    simple: 'UTGST is the Union Territory version of SGST, used in union territories that have no legislature.',
    detail:
      'For a sale within such a union territory (for example Chandigarh or Ladakh), the tax is CGST plus UTGST instead of CGST plus SGST. Union territories that have their own legislature, such as Delhi, use SGST like a state does.',
    example: 'A shop in Chandigarh sells goods at 18% GST to a local customer: 9% CGST + 9% UTGST.',
    hindi:
      'UTGST (केंद्र शासित प्रदेश GST) उन केंद्र शासित प्रदेशों में SGST की जगह लगता है जहाँ अपनी विधानसभा नहीं है, जैसे चंडीगढ़ या लद्दाख। वहाँ अंदरूनी बिक्री पर CGST के साथ UTGST लगता है।',
    related: ['sgst', 'cgst', 'igst'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'gstin',
    term: 'GSTIN',
    aliases: ['gst identification number', 'gst number'],
    category: 'GST',
    simple: 'GSTIN is the 15-character GST number given to every registered business.',
    detail:
      'The first two digits are the state code, the next ten are the business\'s PAN, then come an entity number, the letter Z and a check character. You can verify a GSTIN on the GST Portal. A registered business must show its GSTIN on tax invoices.',
    example: 'An illustrative format: 27ABCDE1234F1Z5, where 27 is the state code and ABCDE1234F is the PAN.',
    hindi:
      'GSTIN 15 अंकों/अक्षरों का GST पहचान नंबर है जो हर पंजीकृत व्यवसाय को मिलता है। इसके पहले दो अंक राज्य का कोड होते हैं और अगले दस अक्षर व्यवसाय का PAN। टैक्स इनवॉइस पर GSTIN लिखना ज़रूरी होता है।',
    related: ['gst-registration', 'gst-invoice', 'gst-return'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'hsn',
    term: 'HSN Code',
    aliases: ['hsn', 'harmonised system of nomenclature', 'harmonized system of nomenclature'],
    category: 'GST',
    simple: 'An HSN code is a standard number that identifies a type of goods so the right GST rate can be applied.',
    detail:
      'HSN is an international system with 6-digit codes; India uses up to 8 digits for goods. The code is shown on tax invoices and in returns. How many digits a business must show depends on its turnover, and the rule can change, so check the latest CBIC notification.',
    example: 'Toothpaste falls under HSN heading 3306. The rate for that heading is looked up using this code.',
    hindi:
      'HSN कोड वस्तुओं की पहचान के लिए एक मानक नंबर है, ताकि उन पर सही GST दर लगाई जा सके। यह अंतरराष्ट्रीय प्रणाली पर आधारित है और भारत में 8 अंकों तक का होता है। इनवॉइस में कितने अंक लिखने हैं, यह टर्नओवर पर निर्भर करता है।',
    related: ['sac', 'gst-invoice', 'taxable-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'sac',
    term: 'SAC Code',
    aliases: ['sac', 'services accounting code'],
    category: 'GST',
    simple: 'A SAC code is the HSN-style number used to classify services under GST.',
    detail:
      'SAC (Services Accounting Code) is a 6-digit code that starts with 99. Just like HSN for goods, it tells you which service category you are dealing with and so which GST rate applies. It is shown on invoices for services.',
    example: 'A freelancer invoicing for software development services mentions the SAC code for that service on the invoice.',
    hindi:
      'SAC कोड सेवाओं के लिए बना वर्गीकरण नंबर है, जैसे वस्तुओं के लिए HSN। यह 6 अंकों का होता है और 99 से शुरू होता है। इससे पता चलता है कि कौन सी सेवा है और उस पर कौन सी GST दर लगेगी।',
    related: ['hsn', 'gst-invoice', 'taxable-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'itc',
    term: 'Input Tax Credit (ITC)',
    aliases: ['itc', 'input tax credit', 'input credit'],
    category: 'GST',
    simple: 'ITC lets a business reduce the GST it owes by the GST it already paid on its purchases.',
    detail:
      'Without ITC, tax would pile up at every step (tax on tax). A registered business can generally claim credit for GST paid on goods and services used for business, if conditions are met, such as having a valid tax invoice, receiving the goods or services, and the supplier having paid the tax. Some purchases are blocked from credit by law, and businesses under the Composition Scheme cannot claim ITC.',
    example: 'You buy materials with ₹180 GST and sell the finished product with ₹360 GST. You pay only ₹360 − ₹180 = ₹180 to the government.',
    hindi:
      'इनपुट टैक्स क्रेडिट (ITC) से कोई व्यवसाय खरीद पर चुकाए गए GST को अपनी बिक्री के GST में से घटा सकता है। इससे कर पर कर नहीं लगता। इसके लिए वैध इनवॉइस जैसी शर्तें पूरी करनी होती हैं। कंपोज़िशन स्कीम वाले ITC नहीं ले सकते।',
    related: ['gst-invoice', 'gst-return', 'composition-scheme', 'reverse-charge'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'reverse-charge',
    term: 'Reverse Charge Mechanism',
    aliases: ['rcm', 'reverse charge'],
    category: 'GST',
    simple: 'Under reverse charge, the buyer (not the seller) pays the GST to the government.',
    detail:
      'Normally the seller collects GST and deposits it. In certain notified cases, for example some services such as goods transport by a goods transport agency, or purchases from unregistered suppliers in specified situations, the law makes the recipient responsible for paying the tax. The list of cases is notified by the government and can change.',
    example: 'A registered business uses a goods transport agency covered under reverse charge. The business pays the GST directly and may claim it as input credit if eligible.',
    hindi:
      'रिवर्स चार्ज में GST विक्रेता की जगह खरीदार सरकार को जमा करता है। यह कुछ अधिसूचित मामलों में ही लागू होता है, जैसे कुछ सेवाएँ या कुछ स्थितियों में अपंजीकृत विक्रेता से खरीद। सूची समय-समय पर बदल सकती है।',
    related: ['itc', 'taxable-supply', 'gst-invoice'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'composition-scheme',
    term: 'Composition Scheme',
    aliases: ['composition', 'composition levy', 'composition dealer'],
    category: 'GST',
    simple: 'A simple scheme for small businesses to pay GST as a small fixed percentage of turnover.',
    detail:
      'Eligible small taxpayers can opt in to pay a fixed percentage of turnover instead of the normal rates, and file simpler returns. In return, they cannot collect GST from customers, cannot claim input tax credit, and face some restrictions such as on inter-state sales. Turnover limits and rates are set by the government and may change, so check the GST Portal.',
    example: 'A small trader under the scheme issues a bill of supply (not a tax invoice) and pays tax as a percentage of total turnover.',
    hindi:
      'कंपोज़िशन स्कीम छोटे व्यवसायों के लिए है, जिसमें वे टर्नओवर का एक छोटा तय प्रतिशत कर के रूप में देते हैं और रिटर्न भी आसान होते हैं। बदले में वे ग्राहकों से GST नहीं वसूल सकते और ITC भी नहीं ले सकते। सीमा और दरें बदल सकती हैं।',
    related: ['itc', 'gst-return', 'gst-registration'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'taxable-supply',
    term: 'Taxable Supply',
    aliases: ['taxable'],
    category: 'GST',
    simple: 'A taxable supply is a sale of goods or services on which GST is charged.',
    detail:
      'If goods or services are not exempt and not outside the scope of GST, their supply is taxable, and GST is charged at the rate for that item. Taxable supplies are the main base on which a registered business calculates its GST.',
    example: 'A salon charging ₹500 for a haircut plus GST is making a taxable supply of services.',
    hindi:
      'कर योग्य आपूर्ति वह बिक्री है जिस पर GST लगता है। अगर कोई वस्तु या सेवा छूट प्राप्त नहीं है, तो उसकी बिक्री पर उसकी निर्धारित दर से GST लगेगा।',
    related: ['exempt-supply', 'nil-rated-supply', 'zero-rated-supply', 'hsn'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'exempt-supply',
    term: 'Exempt Supply',
    aliases: ['exempt', 'exemption'],
    category: 'GST',
    simple: 'An exempt supply is a sale on which the law says no GST is payable.',
    detail:
      'The government can exempt certain goods or services by notification. No GST is charged on an exempt supply, but the seller usually cannot claim input credit for the GST paid on inputs used to make it. Exempt, nil-rated and non-GST supplies are grouped together for some purposes, such as reversing input credit.',
    example: 'Certain basic healthcare and education services are exempt, so those invoices carry no GST.',
    hindi:
      'छूट प्राप्त आपूर्ति पर कानून के अनुसार कोई GST नहीं लगता। सरकार अधिसूचना जारी करके कुछ वस्तुओं या सेवाओं को छूट देती है। ऐसी बिक्री करने वाला आम तौर पर अपनी खरीद पर दिए गए GST का क्रेडिट नहीं ले पाता।',
    related: ['nil-rated-supply', 'zero-rated-supply', 'taxable-supply', 'itc'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'zero-rated-supply',
    term: 'Zero-Rated Supply',
    aliases: ['zero rated', 'zero-rated', 'export of goods', 'exports'],
    category: 'GST',
    simple: 'Zero-rated supplies are exports and supplies to SEZs, which carry no GST burden, and the supplier can still claim input credit.',
    detail:
      'Under the IGST Act, exports of goods or services and supplies to Special Economic Zones are zero-rated. The exporter either exports under bond or letter of undertaking without paying IGST, or pays IGST and claims a refund. Either way, input tax credit is not lost. This is the key difference from an exempt supply.',
    example: 'An Indian company exports garments. It can claim a refund of the input GST so the exported goods leave India tax-free.',
    hindi:
      'शून्य-दर आपूर्ति में निर्यात और SEZ को की गई आपूर्ति आती है। इन पर GST का बोझ नहीं पड़ता और विक्रेता अपना इनपुट टैक्स क्रेडिट भी ले सकता है या रिफंड पा सकता है। यही इसे छूट प्राप्त आपूर्ति से अलग बनाता है।',
    related: ['exempt-supply', 'nil-rated-supply', 'igst', 'itc'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'nil-rated-supply',
    term: 'Nil-Rated Supply',
    aliases: ['nil rated', 'nil-rated', '0% gst', 'zero percent gst'],
    category: 'GST',
    simple: 'A nil-rated supply is a sale whose GST rate is 0%.',
    detail:
      'The item is taxable in principle, but the notified rate is zero, so no GST is charged. It is different from zero-rated supply (exports and SEZ), which allows input credit. In practice, nil-rated and exempt supplies are reported together in returns. Which items are nil-rated can change, so check current notifications.',
    example: 'If an item is notified at a 0% rate, an invoice for ₹500 of that item shows no GST and the total is ₹500.',
    hindi:
      'शून्य दर वाली (Nil-rated) आपूर्ति वह है जिस पर अधिसूचित GST दर 0% है, इसलिए कोई कर नहीं लगता। यह निर्यात वाली शून्य-दर आपूर्ति से अलग है, जिसमें इनपुट टैक्स क्रेडिट मिलता है।',
    related: ['exempt-supply', 'zero-rated-supply', 'taxable-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'gst-registration',
    term: 'GST Registration',
    aliases: ['register for gst', 'gst registration'],
    category: 'GST',
    simple: 'GST registration is the process of getting a GSTIN so that a business can legally collect and pay GST.',
    detail:
      'A business must register when its aggregate turnover goes above the prescribed threshold, or in certain cases regardless of turnover (for example, some categories of inter-state supply and e-commerce sellers). The thresholds differ by type of supply and by state, so check the GST Portal. Registration is done online.',
    example: 'A freelancer whose yearly turnover crosses the threshold applies on the GST Portal, receives a GSTIN, and starts issuing tax invoices.',
    hindi:
      'GST पंजीकरण वह प्रक्रिया है जिससे व्यवसाय को GSTIN मिलता है और वह कानूनी रूप से GST वसूल और जमा कर सकता है। टर्नओवर तय सीमा से ऊपर जाने पर, या कुछ मामलों में टर्नओवर चाहे जो हो, पंजीकरण ज़रूरी होता है। सीमा राज्य और आपूर्ति के प्रकार पर निर्भर करती है।',
    related: ['gstin', 'gst-return', 'gst-invoice', 'composition-scheme'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'gst-return',
    term: 'GST Return',
    aliases: ['gstr', 'gstr-1', 'gstr-3b', 'gst filing', 'file gst'],
    category: 'GST',
    simple: 'A GST return is a periodic statement of sales, purchases and tax that a registered business files online.',
    detail:
      'Regular taxpayers commonly file GSTR-1 (details of outward sales) and GSTR-3B (summary and tax payment), monthly or quarterly depending on the scheme they choose, plus an annual return. Composition taxpayers file different forms. Due dates and forms are set by the government and can change.',
    example: 'A shop owner files GSTR-1 listing the month\'s invoices, then GSTR-3B to pay the net GST after claiming input credit.',
    hindi:
      'GST रिटर्न बिक्री, खरीद और कर का नियमित ब्यौरा है जो पंजीकृत व्यवसाय ऑनलाइन भरता है। आम करदाता GSTR-1 (बिक्री का ब्यौरा) और GSTR-3B (सार और कर भुगतान) भरते हैं, साथ में वार्षिक रिटर्न। तिथियाँ और फॉर्म बदल सकते हैं।',
    related: ['itc', 'gst-registration', 'gstin', 'composition-scheme'],
    source: GST_PORTAL,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'gst-invoice',
    term: 'GST Invoice',
    aliases: ['tax invoice', 'gst bill', 'invoice'],
    category: 'GST',
    simple: 'A GST invoice (tax invoice) is the bill that shows the price, the GST charged and the details of buyer and seller.',
    detail:
      'A proper tax invoice usually shows the supplier\'s name and GSTIN, a unique invoice number and date, a description of goods or services with HSN or SAC, quantity, taxable value, GST rate and amount of each tax (CGST/SGST or IGST), the total, and the place of supply. The buyer needs a valid invoice to claim input tax credit. Larger businesses may need e-invoicing.',
    example: 'Invoice: taxable value ₹1,000, CGST 9% ₹90, SGST 9% ₹90, total ₹1,180.',
    hindi:
      'GST इनवॉइस (टैक्स इनवॉइस) वह बिल है जिसमें कीमत, लगाया गया GST और खरीदार-विक्रेता का विवरण होता है। इसमें GSTIN, इनवॉइस नंबर, तारीख, HSN/SAC, कर की दर और राशि, कुल रकम और आपूर्ति का स्थान लिखा होता है। ITC लेने के लिए वैध इनवॉइस चाहिए।',
    related: ['gstin', 'hsn', 'sac', 'itc', 'credit-note', 'debit-note'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'debit-note',
    term: 'Debit Note',
    aliases: ['gst debit note'],
    category: 'GST',
    simple: 'A debit note is issued by the seller when the invoice value or tax needs to go up.',
    detail:
      'If an original invoice was too low, for example because of a price increase or an undercharged tax, the supplier issues a debit note to add the extra taxable value and tax. It is reported in the supplier\'s returns, and the buyer may be able to claim credit on the additional tax.',
    example: 'An invoice was for ₹10,000, but the final agreed price was ₹10,500. The seller issues a debit note for ₹500 plus applicable GST.',
    hindi:
      'डेबिट नोट विक्रेता तब जारी करता है जब इनवॉइस की रकम या कर बढ़ाना हो, जैसे कीमत बढ़ गई हो या कर कम लगा हो। इसमें अतिरिक्त कर योग्य मूल्य और कर दिखाया जाता है।',
    related: ['credit-note', 'gst-invoice', 'gst-return'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'credit-note',
    term: 'Credit Note',
    aliases: ['gst credit note'],
    category: 'GST',
    simple: 'A credit note is issued by the seller when the invoice value or tax needs to come down.',
    detail:
      'It is used for sales returns, post-sale discounts allowed under the law, or an invoice that was too high. The supplier reports it in returns and reduces their tax liability, and the buyer reduces the related input credit. There are time limits and conditions for issuing credit notes, so check current rules.',
    example: 'A customer returns goods worth ₹2,000. The seller issues a credit note for ₹2,000 plus the GST charged on it.',
    hindi:
      'क्रेडिट नोट विक्रेता तब जारी करता है जब इनवॉइस की रकम या कर घटाना हो, जैसे माल वापसी या अनुमत छूट। इससे विक्रेता की कर देनदारी घटती है और खरीदार का संबंधित क्रेडिट भी घटता है। इसकी समय-सीमा और शर्तें होती हैं।',
    related: ['debit-note', 'gst-invoice', 'gst-return', 'itc'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
  {
    id: 'place-of-supply',
    term: 'Place of Supply',
    aliases: ['pos', 'place of supply'],
    category: 'GST',
    simple: 'Place of supply decides which state a sale is treated as happening in, and so whether CGST+SGST or IGST applies.',
    detail:
      'If the supplier\'s location and the place of supply are in the same state, it is an intra-state supply (CGST + SGST). If they are in different states, it is inter-state (IGST). For goods, the place of supply is generally where the goods are delivered; for services, there are separate rules by type of service. Exact rules are in the IGST Act, so check them for your case.',
    example: 'Seller in Pune ships to a buyer in Chennai: place of supply is Tamil Nadu, so IGST applies. If the buyer were in Mumbai, CGST + SGST would apply.',
    hindi:
      'आपूर्ति का स्थान तय करता है कि बिक्री किस राज्य में मानी जाएगी, और इसी से तय होता है कि CGST+SGST लगेगा या IGST। अगर विक्रेता और आपूर्ति का स्थान एक ही राज्य में हों तो अंतर्राज्यीय नहीं, राज्य के अंदर की बिक्री मानी जाती है। सेवाओं के लिए अलग नियम हैं।',
    related: ['igst', 'cgst', 'sgst', 'time-of-supply'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: 'gst',
  },
  {
    id: 'time-of-supply',
    term: 'Time of Supply',
    aliases: ['tos'],
    category: 'GST',
    simple: 'Time of supply is the date on which the liability to pay GST on a sale arises.',
    detail:
      'It matters because it decides in which return period you must report the sale and pay the tax, and which GST rate applies if the rate changes. It generally depends on dates such as the invoice date, the date payment is received, or when goods are delivered or services are provided. The rules differ for goods, services and reverse-charge cases.',
    example: 'If you issue an invoice on 28 March but receive payment in April, the invoice date usually decides which month the GST belongs to (under the general rules).',
    hindi:
      'आपूर्ति का समय वह तारीख है जब किसी बिक्री पर GST देने की ज़िम्मेदारी बनती है। इससे तय होता है कि बिक्री किस महीने के रिटर्न में दिखानी है और अगर दर बदली हो तो कौन सी दर लगेगी। यह इनवॉइस की तारीख, भुगतान की तारीख आदि पर निर्भर करता है।',
    related: ['place-of-supply', 'gst-invoice', 'gst-return'],
    source: CBIC,
    reviewed: REVIEWED,
    tool: null,
  },
];
