# Master Resource: Invasive Species Management, Ecosystem Restoration, and Environmental AI

This repository is a consolidated intelligence hub prepared for the upcoming environmental AI event hosted by **Inversa** (Inversa Leathers), focusing on their **Origin** platform. It integrates academic research, startup case studies, and practical code implementations to map the future of "habitat intelligence"—the intersection of AI, high-resolution remote sensing, and decentralized data systems used to manage restoration efforts at scale.

---

## 1. AI and Predictive Modeling for Anticipating Invasive Species Spread

The transition from descriptive ecology to predictive environmental science represents a leap in how wildlife agencies manage biological invasions. At its core is **Species Distribution Modeling (SDM)**, which uses non-linear variables to project a species' "realized niche" onto new geographic areas under climate pressure. [4, 5]

### Cutting-Edge Techniques
*   **Spatial CNNs and LSTMs:** Moving beyond static climatic predictors, Convolutional Neural Networks (CNNs) and Geospatial Long Short-Term Memory (LSTM) networks capture the spatial structure and environmental neighborhood of landscapes, identifying unique textures of invasive vegetation with >96% accuracy. [7]
*   **Hybrid SDMs:** Integrating remote sensing, citizen science, and AI to support real-time ecological forecasting and improve spatiotemporal resolution. [12]
*   **Generative AI (GANs) & Transfer Learning:** Utilizing Generative Adversarial Networks to visualize future climate scenarios for policy [15], and transfer learning to adapt models from well-documented species to data-poor regions. [6]
*   **Astrophysics-Inspired Modeling:** Adapting complex pattern recognition algorithms from astrophysics to predict invasiveness with >90% accuracy prior to a species' arrival.

### Citations, Papers, and Code Repositories
*   **Paper:** ["AI and Big Data for Invasion Biology" (2025)](https://ecoevorxiv.org/repository/view/7435/) – Systematic review of deep learning in detection and population forecasting.
*   **Paper:** ["A New AI-Based Method to Help Prevent Biological Invasions" (Journal of Applied Ecology, 2025)](https://uconn.edu) – ASTRO-ML framework for pre-invasion prediction.
*   **Code:** [charlesrocabert/MoRIS](https://github.com/charlesrocabert/MoRIS) – Simulation of human-mediated dispersal routes (roads, transport).
*   **Code:** [alberdilab/invasion_hologenomics](https://github.com/alberdilab/invasion_hologenomics) – Joint Species Distribution Modelling (JSDM) using the HMSC framework.
*   **Code:** [adamanz/invasive-species-tracker](https://github.com/adamanz/invasive-species-tracker) – Early detection using Google Earth Engine and LLMs.

### Ruminating Ideas
*   **Predictive Bycatch Modeling:** Running JSDMs in reverse to find spatial "sweet spots" for removal where invasive density is high but native vulnerability (and bycatch risk) is lowest.
*   **LLM-Driven Early Warning:** Scrapping social media and local news with LLMs to flag unverified sightings, instantly verifying them against global databases to alert local agencies before populations establish.

---

## 2. Modern Data Infrastructure for Ecosystem Management

Scale requires data that is **FAIR** (Findable, Accessible, Interoperable, and Reusable). [16] This pillar moves from siloed databases to dynamic, cloud-native platforms and digital twins.

### Foundations & Standards
*   **Darwin Core (DwC):** The bedrock of biodiversity data exchange, providing a common terminology for taxa and occurrences via "star schema" archives. [17, 19]
*   **SpatioTemporal Asset Catalogs (STAC):** A flexible JSON structure and API for consistently describing and discovering massive geospatial datasets (satellites, LiDAR, drones) through a single interface. [20, 21]
*   **Edge AI & MQTT Protocols:** Processing data at the edge on remote sensors (LoRaWAN/Satellite) and transmitting lightweight MQTT alerts to minimize power and bandwidth consumption. [3]

### Digital Twin Technology
*   **Digital Twin (DT):** A near real-time simulation integrating diverse data streams to test "what-if" scenarios. Projects like **BioDT** address forest dynamics and bird monitoring. [16]
*   **Urban Forestry Twins:** Montreal-based **Jakarto** uses LiDAR-based twins to predict canopy evolution, heat-island risks, and vegetation encroachment on power lines. [25, 26]

### Citations and Platforms
*   **Platform:** [Wildlife Insights](https://www.wildlifeinsights.org/) – Global cloud platform using Google AI to analyze camera trap data.
*   **Standard:** [Camtrap DP](https://github.com/tdwg/camtrap-dp) – Open data exchange format for interoperable camera trap monitoring.
*   **Code:** [tapis-project/camera-traps](https://github.com/tapis-project/camera-traps) – Software for IoT edge computing and real-time MQTT communication.
*   **Code:** [conservationtechlab/animl-py](https://github.com/conservationtechlab/animl-py) – Management and ecological analysis of classification data.

### Ruminating Ideas
*   **Decentralized Autonomous Ecosystems (DAEs):** Using blockchain to validate data—if an independent researcher, a citizen scientist, and an IoT sensor all report a sighting, a smart contract autonomously deploys verification drones or releases funds.
*   **Ecosystem "Snapshot" Replay:** Using digital twins to "rewind" habitat states, helping managers understand the exact inflection point where an invasive species began outcompeting native flora.

---

## 3. Transparent and Scalable Bounty Programs

Modern bounty programs leverage AI and blockchain to mitigate the **Cobra Effect** (perverse incentives to breed pests) and solve the "Last 1%" problem—where eradication effort increases as population density decreases. [30]

### Verification & Incentives
*   **AI-Assisted Confirming:** Platforms like **iMapInvasives** integrate CNNs and the iNaturalist VisionAPI to verify reports with 97% precision, establishing species-specific thresholds based on visual distinctiveness. [13]
*   **Blockchain Provenance:** Secure, tamper-proof ledgers track every stage of biomass removal—essential for commercializing materials like **Inversa Leathers**. [32, 33]
*   **Tokenization:** Projects like **GainForest** and **Regen Network** tokenize ecosystem health, releasing funds to hunters or local communities only upon verified conservation milestones. [32]

### Strategic Shift: Impact over Volume
*   Platforms like Inversa’s **Origin** shift focus from simple biomass removal to "habitat rebound" thresholds. Dynamic pricing algorithms can increase payouts as populations approach zero to maintain hunter engagement during the most difficult phase of eradication. [1, 35]

### Ruminating Ideas
*   **Dynamic Bounty "Surge" Pricing:** Fluctuating payouts based on real-time population density models to ensure the "Last 1%" of individuals are economically viable to hunt.
*   **Gamified Tokenization:** A "Pokemon Go" style platform for verified invasive tracking where users earn digital tokens (NFTs/Crypto) redeemable for gear or cash.

---

## 4. Sensors and Monitoring Tools for Real-Time Change

The paradigm has shifted from passive data collection (retrieving SD cards months later) to active, real-time mesh networks of sensors and AI-assisted traps.

### Advanced Monitoring Tools
*   **MegaDetector (Microsoft AI for Earth):** The industry standard for filtering millions of "blank" images (wind, grass) to identify animals, humans, and vehicles. [1]
*   **Bioacoustics (BirdNET):** Sound-based AI that decodes ecosystems, identifying vocalizations for over 3,000 bird species to track population trends across billions of observations. [39]
*   **Smart Traps:** Using hardware-assisted AI (specifically **YOLO** architecture) to selectively capture target species like tegu lizards while excluding native bycatch. [10]
*   **Edge-AI Devices:** Hardware like **ScrubCam** uses embedded processors (Google Coral) to analyze footage locally and send alerts via 4G/LTE. [4]

### Citations and Code Repositories
*   **Code:** [microsoft/CameraTraps](https://github.com/microsoft/CameraTraps) – Official repo for MegaDetector.
*   **Code:** [google/cameratrapai](https://github.com/google/cameratrapai) – SpeciesNet ensemble for species-level classification.
*   **Code:** [conservationtechlab/scrubcam](https://github.com/conservationtechlab/scrubcam) – Edge-AI field device documentation.
*   **Hardware:** **IOtree Sensor** – Detects vibrations of wood-boring larvae inside trees for early infestation detection.

### Ruminating Ideas
*   **Symbiotic Monitoring with Commercial Fleets:** Equipping logging trucks or fishing boats with edge-AI cameras. As they move through the ecosystem for industrial work, they automatically log sightings of invasive species, turning commercial operations into a passive monitoring grid.
*   **Acoustic Triangulation Mesh:** Using thousands of cheap, solar-powered acoustic sensors to triangulate the coordinates of invasive packs (e.g., feral hogs) in real-time for rapid response.

---

## Regional Focus: Montreal and Quebec AI Ecosystem

Montreal is a global epicenter for responsible AI, offering a unique opportunity to integrate high-level research with regional conservation priorities. [3]

### Key Regional Priorities
*   **Species of Concern:** **Phragmites** (Common Reed) in Saint Lawrence wetlands, **Emerald Ash Borer** in urban canopies, and **Zebra Mussels** in freshwater systems. [11, 40, 42]
*   **Local Infrastructure:**
    *   **Mila:** Pioneers in GANs for climate visualization ("This Climate Does Not Exist"). [15]
    *   **IVADO:** Experts in downscaling global climate models for local ecosystem management. [6]
    *   **McGill’s Bieler School of Environment:** Focuses on bioresource engineering and sustainable restoration strategies. [46]

---

## The Inversa/Origin Case Study: A Modern Management Standard

Inversa provides a blueprint for an "invisible layer of intelligence" for the landscape through its **Origin** platform: [1, 35]
*   **Origin Hawk:** Predictive field app providing geospatial alerts and real-time sync for capture logging.
*   **Origin Hive:** Centralized operational hub for managing budgets, missions, and field crew performance.
*   **Origin Horizon:** Reporting engine that translates field data into measurable ecological ROI for stakeholders.

**Success Metric:** Inversa’s partnership with the Florida FWC has reportedly tripled the removal of invasive pythons from the Everglades through these data-driven engineering methods. [35]

---

## Combined Works Cited
1. [Inversa | Climatebase](https://climatebase.org/company/1142406/inversa)
2. [Inversa by Rob Smittenaar - OKAY DEV](https://okaydev.co/u/robsmittenaar/portfolio/inversa)
3. [Artificial intelligence | Tourisme Montréal](https://meet.mtl.org/en/why-montreal/key-economic-sectors/artificial-intelligence)
4. [Species Distribution Modeling with Remote Sensing - NASA Earthdata](https://www.earthdata.nasa.gov/s3fs-public/2025-11/SDM_Part1_Final.pdf)
5. [Habitat Intelligence: Species Preferences - SAI](https://thesai.org/Downloads/Volume16No6/Paper_98-Habitat_Intelligence.pdf)
6. [Environment | IVADO](https://ivado.ca/en/regroupements/environment/)
7. [Enhanced Invasive Plant Predictive Power - UMN](https://mitppc.umn.edu/news/enhanced-computational-approaches-boost-invasive-plant-predictive-power)
8. [AI-Powered Blockchain for Public Health - MDPI](https://www.mdpi.com/2227-9032/11/1/81)
9. [Wild Intelligence: AI Safeguarding Biodiversity - Medium](https://medium.com/@akankshasinha247/wild-intelligence-how-ai-is-safeguarding-earths-biodiversity-ef1015ab50f5)
10. [Harnessing AI for Invasive Species Detection - NAISMA](https://naisma.org/event/webinar-harnessing-ai-for-invasive-species-detection-smart-traps-drones-and-machine-learning-in-action/)
11. [Invasive Species Centre - Investing](https://www.invasivespeciescentre.ca/about-us/investing/)
12. [Integrating Remote Sensing, Citizen Science, and AI - ResearchGate](https://www.researchgate.net/publication/401610885_Integrating_Remote_Sensing_Citizen_Science_and_AI_in_Next-Generation_Species_Distribution_Models_Emerging_Opportunities_and_Challenges)
13. [AI-Assisted Confirming - iMapInvasives](https://www.nyimapinvasives.org/post/adventures-in-ai-assisted-confirming-how-machine-learning-is-revolutionizing-invasive-species-ident)
14. [CNN-YOLO for real-time animal detection - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12594838/)
15. [AI for Environmental Challenges - Mila](https://mila.quebec/en/news/ai-a-tool-to-better-respond-to-environmental-challenges)
16. [FAIR digital twins for biodiversity - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12864969/)
17. [What is Darwin Core - GBIF](https://www.gbif.org/darwin-core)
18. [Darwin Core (dwc.tdwg.org)](https://dwc.tdwg.org/)
19. [Darwin Core Standards - TDWG](https://www.tdwg.org/standards/dwc/)
20. [SpatioTemporal Asset Catalogue (STAC) - DEA](https://knowledge.dea.ga.gov.au/guides/setup/gis/stac/)
21. [SpatioTemporal Asset Catalogs: STAC](https://stacspec.org/)
22. [Introduction to STAC — ArcGIS Pro](https://pro.arcgis.com/en/pro-app/latest/help/data/imagery/introduction-to-stac.htm)
24. [Monitoring Powerlines and Vegetation Risks - IEEE](https://ieeexplore.ieee.org/iel8/6287639/10820123/11207659.pdf)
25. [Urban Forestry Insights - Jakarto](https://www.jakarto.com/products/vegetation)
26. [Geospatial Solutions - Jakarto](https://www.jakarto.com/fields_of_application)
27. [Computer Vision Digital Twins - ResearchGate](https://www.researchgate.net/publication/396998818_Developing_Computer_Vision-Based_Digital_Twin_for_Vegetation_Management_near_Power_Distribution_Networks)
29. [Commercial trade of invasive species - ResearchGate](https://www.researchgate.net/publication/351370266_Trying_to_collapse_a_population_for_conservation_commercial_trade_of_a_marine_invasive_species_by_artisanal_fishers)
30. [Socioeconomic dilemmas of invasive markets - Oxford](https://academic.oup.com/icesjms/article-pdf/80/1/31/48860182/fsac205.pdf)
31. [Repurposing Perverse Incentives - UNCCD](https://www.unccd.int/sites/default/files/2022-03/UNCCD%20GLO%20WP%20incentives.pdf)
32. [Blockchain and Smart Contracts - GSAP](https://gsapskills.org/technologies/blockchain-and-smart-contracts/)
33. [Blockchain for Environmental Benefits - ResearchGate](https://www.researchgate.net/publication/350061847_Harnessing_Blockchain_Technology_for_the_Delivery_of_Global_Environmental_Benefits)
34. [Tokenisation of forest projects - Cambridge](https://www.cambridge.org/core/journals/journal-of-tropical-ecology/article/tokenisation-of-forest-carbon-project-a-blockchainbased-approach-for-community-engagement/05D1B9E1526E4F9CA4D4E8AE7CA3F64B)
35. [INVERSA Home](https://inversa.com/)
36. [Blockchain for Nature-based Solutions - Utrecht](https://studenttheses.uu.nl/bitstream/handle/20.500.12932/42195/Slootman,%20B.D._9772510.pdf?sequence=1)
37. [Origin Platform - INVERSA](https://inversa.com/origin)
38. [Landscape Assessment of AI for Nature - Columbia](https://www.climate.columbia.edu/sites/default/files/content/research/AI%20for%20Climate%20&%20Nature%20-%20Bezos%20Earth%20Fund/Landscape%20Assessment%20of%20AI%20for%20Climate%20and%20Nature%20-%20May%202024.pdf)
39. [AI and Technology for Ornithology - ResearchGate](https://www.researchgate.net/publication/395412583_A_Symbiotic_Revolution_Between_Artificial_Intelligence_Research_and_Technology_in_Favor_of_Ornithology)
40. [Nature-based climate solutions - NatureQuebec](https://naturequebec.org/wp-content/uploads/2024/05/GU_municipalites_ENSM_2024_ENG_HR.pdf)
41. [IRBV Université de Montréal Programme](https://irbv.umontreal.ca/wp-content/uploads/cba-abc2014-programme.pdf)
42. [Mapping Invasive Phragmites - Frontiers](https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2021.757871/full)
43. [Phragmites in North America - NRC](https://www.nrc.gov/docs/ML1434/ML14345A556.pdf)
44. [Forest Structure Among Urban Woodlands - BioOne](https://bioone.org/journals/ecoscience/volume-32/issue-1/11956860.2025.2495427/Forest-Structure-But-Not-Tree-Diversity-Differs-Among-Urban-Woodlands/10.1080/11956860.2025.2495427.short)
45. [Canada Water Agency Investments](https://www.canada.ca/en/canada-water-agency/news/2025/12/protecting-fresh-water-canada-water-agency-invests-over-45-million-in-39-new-projects-across-the-country.html)
46. [WELL-E: Rethinking Cow Care with AI - McGill](https://www.mcgill.ca/macdonald/channels/news/well-e-rethinking-cow-care-ai-368517)
47. [Inversa Case Study - Awwwards](https://www.awwwards.com/inversa-case-study.html)
