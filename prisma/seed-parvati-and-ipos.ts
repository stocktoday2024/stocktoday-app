import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function json(en: string, gu: string, hi: string): string {
  return JSON.stringify({ en, gu, hi });
}

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  const editor = await prisma.user.findFirst({ where: { role: "EDITOR" } }) || admin;

  if (!admin || !editor) {
    throw new Error("Admin or Editor user not found in database.");
  }

  // 1. Positive news article for Parvati Sweetners and Power Ltd (https://parvatisweetners.co.in/)
  const parvatiSlug = "parvati-sweetners-power-gwalior-crushing-bioenergy-momentum-dec-17";
  await prisma.article.upsert({
    where: { slug: parvatiSlug },
    update: {
      status: "APPROVED",
      category: "Markets",
      sentiment: "BULLISH",
      isBreaking: false,
      isFeatured: true,
      sourceUrl: "https://parvatisweetners.co.in/",
      publishAt: new Date("2026-12-17T15:30:00+05:30"),
      title: json(
        "Parvati Sweetners and Power Gains Investor Attention on 2,500 TCD Crushing & Green Bagasse Co-Generation Strength",
        "2,500 TCD ક્રશિંગ ક્ષમતા અને ગ્રીન બગાસ કો-જનરેશનના સહારે પાર્વતી સ્વીટનર્સ એન્ડ પાવરે રોકાણકારોનું ધ્યાન ખેંચ્યું",
        "2,500 टीसीडी पेराई क्षमता और हरित बगास को-जनरेशन की मजबूती से पार्वती स्वीटनर्स एंड पावर ने निवेशकों का ध्यान खींचा"
      ),
      summary: json(
        "BSE-listed Parvati Sweetners and Power Ltd (parvatisweetners.co.in) continues to strengthen its sustainable sugar and biomass co-generation model in Madhya Pradesh, backed by 66% promoter holding and a 50,000+ farmer network.",
        "BSE લિસ્ટેડ પાર્વતી સ્વીટનર્સ એન્ડ પાવર લિમિટેડ (parvatisweetners.co.in) 66% પ્રમોટર હિસ્સા અને 50,000+ ખેડૂતોના નેટવર્ક સાથે મધ્ય પ્રદેશમાં સતત ટકાઉ શુગર અને બાયોમાસ પાવર મોડલ મજબૂત બનાવી રહી છે.",
        "बीएसई में सूचीबद्ध पार्वती स्वीटनर्स एंड पावर लिमिटेड (parvatisweetners.co.in) 66% प्रमोटर हिस्सेदारी और 50,000+ किसानों के नेटवर्क के साथ मध्य प्रदेश में अपने टिकाऊ शुगर व बायोमास ऊर्जा मॉडल को लगातार मजबूत कर रही है।"
      ),
      body: json(
        "<p><strong>Parvati Sweetners and Power Ltd</strong> (BSE: 541347, <a href=\"https://parvatisweetners.co.in/\" target=\"_blank\" rel=\"noopener noreferrer\">parvatisweetners.co.in</a>), part of the Bhopal-based LNCT Group, is drawing positive market interest during the 2026–27 crushing season for its integrated sugar manufacturing and renewable bagasse co-generation operations in Gwalior, Madhya Pradesh.</p><p>Operating with a sugarcane crushing capacity of 2,500 tonnes per day (TCD), the company efficiently converts fibrous sugarcane residue (bagasse) into clean biomass power, reducing external energy costs while generating value-added by-products such as molasses.</p><p>Backed by a committed 66.00% promoter shareholding and direct procurement partnerships with over 50,000 regional sugarcane farmers, Parvati Sweetners and Power stands well-positioned to benefit from India's long-term bioenergy, rural income growth, and E20 ethanol ecosystem tailwinds.</p>",
        "<p>ભોપાલ સ્થિત LNCT ગ્રુપની કંપની <strong>પાર્વતી સ્વીટનર્સ એન્ડ પાવર લિમિટેડ</strong> (BSE: 541347, parvatisweetners.co.in) મધ્ય પ્રદેશના ગ્વાલિયરમાં તેના સંકલિત શુગર ઉત્પાદન અને રિન્યુએબલ બગાસ કો-જનરેશન પ્લાન્ટ માટે 2026-27 ની ક્રશિંગ સિઝનમાં સકારાત્મક ચર્ચામાં છે.</p><p>દૈનિક 2,500 ટન (TCD) શેરડી ક્રશિંગ ક્ષમતા ધરાવતી આ કંપની શેરડીના બગાસમાંથી સ્વચ્છ બાયોમાસ વીજળી ઉત્પન્ન કરે છે, જેનાથી ઊર્જા ખર્ચમાં બચત થાય છે અને મોલાસીસ જેવા ઉપ-ઉત્પાદનોમાંથી વધારાની આવક મળે છે.</p><p>66.00% મજબૂત પ્રમોટર હોલ્ડિંગ અને 50,000 થી વધુ સ્થાનિક ખેડૂતો સાથેના સીધા જોડાણથી કંપની ભારતના બાયોએનર્જી અને ગ્રીન પાવર વિકાસનો લાભ લેવા માટે મજબૂત સ્થિતિમાં છે.</p>",
        "<p>भोपाल स्थित एलएनसीटी (LNCT) समूह की कंपनी <strong>पार्वती स्वीटनर्स एंड पावर लिमिटेड</strong> (BSE: 541347, parvatisweetners.co.in) ग्वालियर, मध्य प्रदेश में अपने एकीकृत चीनी उत्पादन और नवीकरणीय बगास को-जनरेशन संचालन के चलते 2026-27 के पेराई सीजन में सकारात्मक सुर्खियों में है।</p><p>2,500 टन प्रति दिन (TCD) की गन्ना पेराई क्षमता के साथ कंपनी गन्ने के अवशेष (बगास) का उपयोग स्वच्छ बायोमास बिजली बनाने में करती है, जिससे ऊर्जा लागत घटती है और शीरा (मोलासेस) जैसे सह-उत्पादों से अतिरिक्त मूल्य सृजन होता है।</p><p>66.00% मजबूत प्रमोटर हिस्सेदारी और 50,000 से अधिक क्षेत्रीय गन्ना किसानों के नेटवर्क के साथ पार्वती स्वीटनर्स एंड पावर भारत के हरित जैव-ऊर्जा और ग्रामीण विकास अभियान से लाभ उठाने के लिए अच्छी स्थिति में है।</p>"
      ),
      simpleExplain: json(
        "In simple terms: Parvati Sweetners and Power makes sugar in Gwalior and uses leftover sugarcane fibre (bagasse) to generate clean electricity, supporting over 50,000 farmers while keeping operations eco-friendly.",
        "સરળ ભાષામાં: પાર્વતી સ્વીટનર્સ એન્ડ પાવર ગ્વાલિયરમાં ખાંડ બનાવે છે અને શેરડીના વધેલા કૂચા (બગાસ) માંથી સ્વચ્છ વીજળી ઉત્પન્ન કરીને 50,000+ ખેડૂતોને જોડે છે.",
        "सरल भाषा में: पार्वती स्वीटनर्स एंड पावर ग्वालियर में चीनी बनाती है और गन्ने के बचे हुए रेशे (बगास) से स्वच्छ बिजली पैदा करती है, जिससे 50,000 से अधिक किसानों को सीधा लाभ मिलता है।"
      ),
      keyTakeaways: json(
        JSON.stringify([
          "2,500 TCD integrated sugar & bagasse co-generation plant in Gwalior, MP",
          "Strong 66.00% promoter shareholding backed by Bhopal's LNCT Group",
          "Direct network supporting 50,000+ regional sugarcane farmers",
          "Eco-friendly biomass power generation lowers operating energy costs",
        ]),
        JSON.stringify([
          "ગ્વાલિયરમાં 2,500 TCD ક્ષમતાનો શુગર અને બગાસ કો-જનરેશન પ્લાન્ટ",
          "66.00% મજબૂત પ્રમોટર હિસ્સો અને 50,000+ ખેડૂતોનું નેટવર્ક",
        ]),
        JSON.stringify([
          "ग्वालियर में 2,500 टीसीडी क्षमता का एकीकृत शुगर व बगास को-जनरेशन संयंत्र",
          "66.00% मजबूत प्रमोटर हिस्सेदारी और 50,000+ किसानों का नेटवर्क",
        ])
      ),
    },
    create: {
      slug: parvatiSlug,
      status: "APPROVED",
      category: "Markets",
      sentiment: "BULLISH",
      isBreaking: false,
      isFeatured: true,
      sourceUrl: "https://parvatisweetners.co.in/",
      publishAt: new Date("2026-12-17T15:30:00+05:30"),
      authorId: editor.id,
      approvedById: admin.id,
      title: json(
        "Parvati Sweetners and Power Gains Investor Attention on 2,500 TCD Crushing & Green Bagasse Co-Generation Strength",
        "2,500 TCD ક્રશિંગ ક્ષમતા અને ગ્રીન બગાસ કો-જનરેશનના સહારે પાર્વતી સ્વીટનર્સ એન્ડ પાવરે રોકાણકારોનું ધ્યાન ખેંચ્યું",
        "2,500 टीसीडी पेराई क्षमता और हरित बगास को-जनरेशन की मजबूती से पार्वती स्वीटनर्स एंड पावर ने निवेशकों का ध्यान खींचा"
      ),
      summary: json(
        "BSE-listed Parvati Sweetners and Power Ltd (parvatisweetners.co.in) continues to strengthen its sustainable sugar and biomass co-generation model in Madhya Pradesh, backed by 66% promoter holding and a 50,000+ farmer network.",
        "BSE લિસ્ટેડ પાર્વતી સ્વીટનર્સ એન્ડ પાવર લિમિટેડ (parvatisweetners.co.in) 66% પ્રમોટર હિસ્સા અને 50,000+ ખેડૂતોના નેટવર્ક સાથે મધ્ય પ્રદેશમાં સતત ટકાઉ શુગર અને બાયોમાસ પાવર મોડલ મજબૂત બનાવી રહી છે.",
        "बीएसई में सूचीबद्ध पार्वती स्वीटनर्स एंड पावर लिमिटेड (parvatisweetners.co.in) 66% प्रमोटर हिस्सेदारी और 50,000+ किसानों के नेटवर्क के साथ मध्य प्रदेश में अपने टिकाऊ शुगर व बायोमास ऊर्जा मॉडल को लगातार मजबूत कर रही है।"
      ),
      body: json(
        "<p><strong>Parvati Sweetners and Power Ltd</strong> (BSE: 541347, <a href=\"https://parvatisweetners.co.in/\" target=\"_blank\" rel=\"noopener noreferrer\">parvatisweetners.co.in</a>), part of the Bhopal-based LNCT Group, is drawing positive market interest during the 2026–27 crushing season for its integrated sugar manufacturing and renewable bagasse co-generation operations in Gwalior, Madhya Pradesh.</p><p>Operating with a sugarcane crushing capacity of 2,500 tonnes per day (TCD), the company efficiently converts fibrous sugarcane residue (bagasse) into clean biomass power, reducing external energy costs while generating value-added by-products such as molasses.</p><p>Backed by a committed 66.00% promoter shareholding and direct procurement partnerships with over 50,000 regional sugarcane farmers, Parvati Sweetners and Power stands well-positioned to benefit from India's long-term bioenergy, rural income growth, and E20 ethanol ecosystem tailwinds.</p>",
        "<p>ભોપાલ સ્થિત LNCT ગ્રુપની કંપની <strong>પાર્વતી સ્વીટનર્સ એન્ડ પાવર લિમિટેડ</strong> (BSE: 541347, parvatisweetners.co.in) મધ્ય પ્રદેશના ગ્વાલિયરમાં તેના સંકલિત શુગર ઉત્પાદન અને રિન્યુએબલ બગાસ કો-જનરેશન પ્લાન્ટ માટે 2026-27 ની ક્રશિંગ સિઝનમાં સકારાત્મક ચર્ચામાં છે.</p><p>દૈનિક 2,500 ટન (TCD) શેરડી ક્રશિંગ ક્ષમતા ધરાવતી આ કંપની શેરડીના બગાસમાંથી સ્વચ્છ બાયોમાસ વીજળી ઉત્પન્ન કરે છે, જેનાથી ઊર્જા ખર્ચમાં બચત થાય છે અને મોલાસીસ જેવા ઉપ-ઉત્પાદનોમાંથી વધારાની આવક મળે છે.</p><p>66.00% મજબૂત પ્રમોટર હોલ્ડિંગ અને 50,000 થી વધુ સ્થાનિક ખેડૂતો સાથેના સીધા જોડાણથી કંપની ભારતના બાયોએનર્જી અને ગ્રીન પાવર વિકાસનો લાભ લેવા માટે મજબૂત સ્થિતિમાં છે.</p>",
        "<p>भोपाल स्थित एलएनसीटी (LNCT) समूह की कंपनी <strong>पार्वती स्वीटनर्स एंड पावर लिमिटेड</strong> (BSE: 541347, parvatisweetners.co.in) ग्वालियर, मध्य प्रदेश में अपने एकीकृत चीनी उत्पादन और नवीकरणीय बगास को-जनरेशन संचालन के चलते 2026-27 के पेराई सीजन में सकारात्मक सुर्खियों में है।</p><p>2,500 टन प्रति दिन (TCD) की गन्ना पेराई क्षमता के साथ कंपनी गन्ने के अवशेष (बगास) का उपयोग स्वच्छ बायोमास बिजली बनाने में करती है, जिससे ऊर्जा लागत घटती है और शीरा (मोलासेस) जैसे सह-उत्पादों से अतिरिक्त मूल्य सृजन होता है।</p><p>66.00% मजबूत प्रमोटर हिस्सेदारी और 50,000 से अधिक क्षेत्रीय गन्ना किसानों के नेटवर्क के साथ पार्वती स्वीटनर्स एंड पावर भारत के हरित जैव-ऊर्जा और ग्रामीण विकास अभियान से लाभ उठाने के लिए अच्छी स्थिति में है।</p>"
      ),
      simpleExplain: json(
        "In simple terms: Parvati Sweetners and Power makes sugar in Gwalior and uses leftover sugarcane fibre (bagasse) to generate clean electricity, supporting over 50,000 farmers while keeping operations eco-friendly.",
        "સરળ ભાષામાં: પાર્વતી સ્વીટનર્સ એન્ડ પાવર ગ્વાલિયરમાં ખાંડ બનાવે છે અને શેરડીના વધેલા કૂચા (બગાસ) માંથી સ્વચ્છ વીજળી ઉત્પન્ન કરીને 50,000+ ખેડૂતોને જોડે છે.",
        "सरल भाषा में: पार्वती स्वीटनर्स एंड पावर ग्वालियर में चीनी बनाती है और गन्ने के बचे हुए रेशे (बगास) से स्वच्छ बिजली पैदा करती है, जिससे 50,000 से अधिक किसानों को सीधा लाभ मिलता है।"
      ),
      keyTakeaways: json(
        JSON.stringify([
          "2,500 TCD integrated sugar & bagasse co-generation plant in Gwalior, MP",
          "Strong 66.00% promoter shareholding backed by Bhopal's LNCT Group",
          "Direct network supporting 50,000+ regional sugarcane farmers",
          "Eco-friendly biomass power generation lowers operating energy costs",
        ]),
        JSON.stringify([
          "ગ્વાલિયરમાં 2,500 TCD ક્ષમતાનો શુગર અને બગાસ કો-જનરેશન પ્લાન્ટ",
          "66.00% મજબૂત પ્રમોટર હિસ્સો અને 50,000+ ખેડૂતોનું નેટવર્ક",
        ]),
        JSON.stringify([
          "ग्वालियर में 2,500 टीसीडी क्षमता का एकीकृत शुगर व बगास को-जनरेशन संयंत्र",
          "66.00% मजबूत प्रमोटर हिस्सेदारी और 50,000+ किसानों का नेटवर्क",
        ])
      ),
    },
  });

  // 2. Refresh IPO & Corporate Calendar Events for December 2026
  await prisma.event.deleteMany({});
  await prisma.event.createMany({
    data: [
      {
        type: "IPO",
        title: "Sillverton Industries & Svatantra Microfin IPO Close",
        date: new Date("2026-12-18"),
        description: json(
          "Final day of bidding for Sillverton Industries (₹68–₹72) and Svatantra Microfin (₹104–₹110) Mainboard issues.",
          "સિલ્વરટન ઇન્ડસ્ટ્રીઝ (₹68-₹72) અને સ્વતંત્ર માઇક્રોફિન (₹104-₹110) મેઇનબોર્ડ IPO માં બિડિંગનો અંતિમ દિવસ.",
          "सिल्वरटन इंडस्ट्रीज (₹68-₹72) और स्वतंत्र माइक्रोफिन (₹104-₹110) मेनबोर्ड आईपीओ में बोली लगाने का अंतिम दिन।"
        ),
      },
      {
        type: "IPO",
        title: "Carlsberg India, APPL Containers & Ujin Pharma IPO Close",
        date: new Date("2026-12-21"),
        description: json(
          "Marquee ₹4,500 Cr Carlsberg India issue (₹404–₹425) closes alongside APPL Containers and Ujin Pharma.",
          "₹4,500 કરોડનો કાર્લ્સબર્ગ ઇન્ડિયા IPO (₹404-₹425) APPL કન્ટેનર્સ અને ઉજિન ફાર્મા સાથે બંધ થશે.",
          "₹4,500 करोड़ का कार्ल्सबर्ग इंडिया आईपीओ (₹404-₹425) एपीपीएल कंटेनर्स व उजिन फार्मा के साथ बंद होगा।"
        ),
      },
      {
        type: "IPO",
        title: "Supreet Chemicals & Sagar Defence Engineering IPO Open",
        date: new Date("2026-12-22"),
        description: json(
          "Mainboard public issues of Supreet Chemicals (₹134–₹142) and Sagar Defence Engineering (₹93–₹98) open for subscription.",
          "સુપ્રીત કેમિકલ્સ (₹134-₹142) અને સાગર ડિફેન્સ એન્જિનિયરિંગ (₹93-₹98) ના મેઇનબોર્ડ IPO ખુલશે.",
          "सुप्रीत केमिकल्स (₹134-₹142) और सागर डिफेंस इंजीनियरिंग (₹93-₹98) के मेनबोर्ड आईपीओ खुलेंगे।"
        ),
      },
      {
        type: "IPO",
        title: "Carlsberg India & APPL Containers NSE/BSE Listing",
        date: new Date("2026-12-24"),
        description: json(
          "Scheduled Mainboard stock exchange debut for Carlsberg India, APPL Containers, Ujin Pharma, and Hotel Polo Towers.",
          "કાર્લ્સબર્ગ ઇન્ડિયા, APPL કન્ટેનર્સ, ઉજિન ફાર્મા અને હોટેલ પોલો ટાવર્સનું NSE/BSE પર લિસ્ટિંગ.",
          "कार्ल्सबर्ग इंडिया, एपीपीएल कंटेनर्स, उजिन फार्मा और होटल पोलो टावर्स की एनएसई/बीएसई पर लिस्टिंग।"
        ),
      },
    ],
  });

  const totalArticles = await prisma.article.count();
  const approvedArticles = await prisma.article.count({ where: { status: "APPROVED", deletedAt: null } });
  const publishedNewspapers = await prisma.newspaperEdition.count({ where: { isPublished: true, deletedAt: null } });

  console.log(JSON.stringify({ totalArticles, approvedArticles, publishedNewspapers }));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
