export interface Question {
  id: number;
  chapter: number;
  chapterName: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const questions: Question[] = [
  // ─── CHAPITRE 1 : FONDAMENTAUX DES TESTS (100 questions) ───
  {
    id: 1, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition correcte d'un défaut (bug) ?",
    options: ["Une imperfection dans un composant ou système qui peut causer une défaillance", "Une déviation du comportement attendu observée lors de l'exécution", "Une action humaine qui produit un résultat incorrect", "Un état du système qui ne répond pas aux exigences"],
    correct: 0,
    explanation: "Un défaut (ou bug) est une imperfection dans un composant ou système pouvant causer une défaillance. L'erreur humaine produit le défaut, et le défaut peut provoquer une défaillance."
  },
  {
    id: 2, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'une défaillance ?",
    options: ["Une imperfection dans le code", "Une erreur commise par un développeur", "Un événement où un composant ne réalise pas la fonction requise dans les limites définies", "Un écart entre le résultat obtenu et le résultat attendu dans un cas de test"],
    correct: 2,
    explanation: "Une défaillance est un événement où un composant ou système ne réalise pas la fonction requise dans les limites spécifiées. Elle est généralement causée par un défaut."
  },
  {
    id: 3, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans la terminologie ISTQB, qu'est-ce qu'une erreur ?",
    options: ["Un événement observable indésirable", "Une action humaine qui produit un résultat incorrect", "Un défaut dans le code source", "Une déviation par rapport aux exigences"],
    correct: 1,
    explanation: "Une erreur est une action humaine qui produit un résultat incorrect. L'erreur mène au défaut, qui peut mener à une défaillance."
  },
  {
    id: 4, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel est l'ordre causal correct entre erreur, défaut et défaillance ?",
    options: ["Défaillance → Défaut → Erreur", "Défaut → Erreur → Défaillance", "Erreur → Défaut → Défaillance", "Erreur → Défaillance → Défaut"],
    correct: 2,
    explanation: "L'ordre causal est : une Erreur (humaine) produit un Défaut (dans le code/document), qui peut provoquer une Défaillance (comportement observable incorrect)."
  },
  {
    id: 5, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un faux positif dans le contexte des tests ?",
    options: ["Un test qui échoue alors que le logiciel fonctionne correctement", "Un test qui passe alors que le logiciel contient un défaut", "Un défaut détecté en production", "Un cas de test qui ne couvre pas les exigences"],
    correct: 0,
    explanation: "Un faux positif est un résultat de test qui indique un défaut alors qu'il n'en existe pas réellement. Le test échoue à tort."
  },
  {
    id: 6, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un faux négatif dans le contexte des tests ?",
    options: ["Un test qui échoue à tort", "Un test qui passe alors qu'il devrait échouer (défaut non détecté)", "Un cas de test invalide", "Un résultat de test ambigu"],
    correct: 1,
    explanation: "Un faux négatif est un résultat de test qui indique l'absence de défaut alors qu'il en existe un. Le défaut passe inaperçu."
  },
  {
    id: 7, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel est le PREMIER principe de test selon l'ISTQB ?",
    options: ["Les tests exhaustifs sont impossibles", "Les tests montrent la présence de défauts, pas leur absence", "Tester tôt économise du temps et de l'argent", "Le regroupement des défauts"],
    correct: 1,
    explanation: "Le 1er principe : Les tests montrent la présence de défauts, pas leur absence. Tester réduit la probabilité que des défauts non découverts restent, mais ne prouve pas la correction parfaite."
  },
  {
    id: 8, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel principe stipule qu'il est impossible de tester toutes les combinaisons d'entrées et de préconditions ?",
    options: ["Principe 1 : Les tests montrent la présence de défauts", "Principe 2 : Les tests exhaustifs sont impossibles", "Principe 3 : Tester tôt", "Principe 5 : Le paradoxe du pesticide"],
    correct: 1,
    explanation: "Le 2e principe : Les tests exhaustifs sont impossibles, sauf pour des objets triviaux. Au lieu d'essayer de tester tout, on utilise des techniques de priorisation et de sélection."
  },
  {
    id: 9, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Le paradoxe du pesticide signifie que :",
    options: ["Plus on teste, plus on trouve des défauts", "Si les mêmes tests sont répétés, ils cesseront de trouver de nouveaux défauts", "Les tests automatisés sont plus efficaces que les tests manuels", "Les défauts se concentrent dans peu de modules"],
    correct: 1,
    explanation: "Principe 5 (Paradoxe du pesticide) : Si les mêmes tests sont exécutés encore et encore, ils ne trouveront plus de nouveaux défauts. Les cas de test doivent être régulièrement revus et mis à jour."
  },
  {
    id: 10, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Le principe 'Regroupement des défauts' (Defect clustering) indique que :",
    options: ["Les défauts sont uniformément répartis dans tout le code", "Un petit nombre de modules contient la plupart des défauts", "Les défauts se produisent principalement lors de la maintenance", "Les défauts sont toujours liés aux exigences"],
    correct: 1,
    explanation: "Principe 4 : Le regroupement des défauts. Un petit nombre de modules contient généralement la majorité des défauts découverts (règle 80/20). Cela guide la priorisation des tests."
  },
  {
    id: 11, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel principe stipule que les tests dépendent du contexte du projet ?",
    options: ["Principe 2", "Principe 4", "Principe 6", "Principe 7"],
    correct: 2,
    explanation: "Principe 6 : Les tests dépendent du contexte. On teste différemment un logiciel de sécurité critique par rapport à un site e-commerce. L'approche s'adapte au contexte."
  },
  {
    id: 12, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Que signifie le 7e principe 'L'illusion de l'absence d'erreurs' ?",
    options: ["Trouver et corriger des défauts est inutile si le logiciel ne répond pas aux besoins des utilisateurs", "Un logiciel sans défaut est toujours utilisable", "Les tests prouvent que le logiciel est correct", "L'absence de défauts garantit la qualité"],
    correct: 0,
    explanation: "Principe 7 : Trouver et corriger des défauts est sans valeur si le système construit ne répond pas aux besoins et attentes des utilisateurs."
  },
  {
    id: 13, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la PREMIÈRE activité du processus de test selon l'ISTQB CTFL v4.0 ?",
    options: ["Analyse de test", "Conception de test", "Planification des tests", "Implémentation des tests"],
    correct: 2,
    explanation: "Les 7 activités du processus de test sont : 1) Planification, 2) Pilotage et contrôle, 3) Analyse, 4) Conception, 5) Implémentation, 6) Exécution, 7) Clôture."
  },
  {
    id: 14, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Lors de l'activité d'analyse de test, que produit-on principalement ?",
    options: ["Des cas de test", "Des conditions de test", "Des scripts de test", "Des rapports de test"],
    correct: 1,
    explanation: "L'analyse de test identifie les conditions de test (ce qui sera testé). La conception transforme ces conditions en cas de test concrets."
  },
  {
    id: 15, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle activité du processus de test implique la création des cas de test et des procédures de test ?",
    options: ["Analyse", "Conception", "Implémentation", "Exécution"],
    correct: 1,
    explanation: "La conception de test transforme les conditions de test en cas de test, procédures de test et données de test. L'implémentation concerne la préparation de l'environnement."
  },
  {
    id: 16, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la traçabilité dans le contexte des tests ?",
    options: ["La capacité de suivre l'exécution des tests en temps réel", "La relation entre les éléments de test et les exigences ou les risques", "Le suivi des défauts trouvés", "La documentation des résultats de test"],
    correct: 1,
    explanation: "La traçabilité permet de relier les cas de test aux exigences, aux risques et aux éléments de conception. Elle aide à mesurer la couverture et l'impact des changements."
  },
  {
    id: 17, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel est le rôle principal d'un testeur dans la psychologie des tests ?",
    options: ["Trouver le maximum de défauts pour ralentir le développement", "Avoir un état d'esprit constructif et curieux pour améliorer la qualité", "S'opposer aux développeurs", "Approuver le logiciel avant la livraison"],
    correct: 1,
    explanation: "Le testeur doit avoir un état d'esprit curieux, critique et constructif. Les conflits doivent être évités en communiquant de façon professionnelle et collaborative."
  },
  {
    id: 18, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le biais de confirmation dans les tests ?",
    options: ["La tendance à confirmer que le logiciel fonctionne correctement sans tester suffisamment", "La tendance à chercher des preuves qui confirment nos croyances existantes", "La tendance à ne tester que les fonctionnalités principales", "La tendance à confirmer tous les défauts sans les analyser"],
    correct: 1,
    explanation: "Le biais de confirmation est la tendance à chercher et favoriser les informations qui confirment nos hypothèses préexistantes. Les testeurs doivent l'éviter en testant objectivement."
  },
  {
    id: 19, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Pourquoi une certaine indépendance entre testeurs et développeurs est-elle bénéfique ?",
    options: ["Pour créer une compétition saine entre les équipes", "Pour éviter le biais de confirmation de l'auteur et avoir un regard objectif", "Pour réduire les coûts de test", "Pour accélérer le développement"],
    correct: 1,
    explanation: "L'indépendance réduit le biais de l'auteur. Un développeur tende à tester ce qu'il pense correct. Un testeur indépendant adopte une perspective différente, plus objective."
  },
  {
    id: 20, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation décrit le mieux la différence entre tests de vérification et tests de validation ?",
    options: ["La vérification teste les performances, la validation teste les fonctionnalités", "La vérification vérifie si on a construit le produit correctement, la validation si on a construit le bon produit", "La vérification est manuelle, la validation est automatisée", "Il n'y a pas de différence entre les deux termes"],
    correct: 1,
    explanation: "Vérification : avons-nous construit le produit correctement (conformité aux spécifications) ? Validation : avons-nous construit le bon produit (répond aux besoins utilisateurs) ?"
  },
  {
    id: 21, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quel principe de test stipule que les tests doivent commencer le plus tôt possible ?",
    options: ["Principe 1", "Principe 2", "Principe 3", "Principe 4"],
    correct: 2,
    explanation: "Principe 3 : Tester tôt économise du temps et de l'argent. Plus un défaut est trouvé tôt, moins il coûte cher à corriger (règle des 10x : coût multiplie à chaque phase)."
  },
  {
    id: 22, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le testware ?",
    options: ["Le logiciel de gestion des tests", "Tous les artéfacts produits lors des activités de test (cas de test, plans, scripts...)", "Les outils d'automatisation de test", "La documentation des exigences de test"],
    correct: 1,
    explanation: "Le testware désigne tous les artéfacts produits par les activités de test : plans de test, cas de test, scripts, données de test, rapports, etc."
  },
  {
    id: 23, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la différence principale entre test et débogage ?",
    options: ["Le test trouve des défauts, le débogage reproduit, identifie et corrige la cause du défaut", "Le test est manuel, le débogage est automatisé", "Le test est effectué par les testeurs, le débogage par les managers", "Il n'y a pas de différence"],
    correct: 0,
    explanation: "Le test détecte les défaillances et signale les défauts. Le débogage est l'activité du développeur qui consiste à reproduire, diagnostiquer et corriger le défaut."
  },
  {
    id: 24, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle activité fait partie de la clôture de test ?",
    options: ["Conception des cas de test", "Analyse des leçons apprises et archivage du testware", "Exécution des tests de régression", "Identification des conditions de test"],
    correct: 1,
    explanation: "La clôture comprend : vérification que les critères de sortie sont satisfaits, création du rapport de synthèse, analyse des leçons apprises et archivage du testware pour réutilisation."
  },
  {
    id: 25, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans le processus de test, qu'est-ce que le pilotage et contrôle ?",
    options: ["L'activité de création des cas de test", "Le suivi continu de l'avancement des tests et prise d'actions correctives", "L'exécution des tests automatisés", "La revue des exigences"],
    correct: 1,
    explanation: "Le pilotage compare l'avancement réel au plan. Le contrôle prend des actions correctives si nécessaire pour atteindre les objectifs de test."
  },
  {
    id: 26, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une base de test ?",
    options: ["L'environnement de test initial", "L'ensemble de la documentation sur laquelle se basent les cas de test", "Le premier niveau de test effectué", "La version de référence du logiciel"],
    correct: 1,
    explanation: "La base de test est l'ensemble de la documentation (exigences, spécifications, design) servant à l'analyse et conception des cas de test."
  },
  {
    id: 27, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un critère de sortie (exit criterion) ?",
    options: ["Une condition pour démarrer les tests", "Une condition qui doit être satisfaite pour terminer les tests", "Un défaut bloquant les tests", "Un cas de test échoué"],
    correct: 1,
    explanation: "Les critères de sortie (exit criteria / done criteria) sont les conditions qui doivent être remplies pour considérer une activité de test terminée (ex: 95% des cas exécutés, 0 défaut bloquant)."
  },
  {
    id: 28, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un critère d'entrée (entry criterion) ?",
    options: ["La condition pour qu'un défaut soit accepté", "La condition préalable pour débuter une activité de test", "La définition du premier cas de test", "La qualification requise pour les testeurs"],
    correct: 1,
    explanation: "Les critères d'entrée (entry criteria / ready criteria) définissent les conditions préalables pour démarrer une activité de test (ex: environnement disponible, cas de test revus)."
  },
  {
    id: 29, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un cas de test (test case) ?",
    options: ["Un scénario de test non documenté", "Un ensemble de préconditions, entrées, actions, résultats attendus et postconditions", "Un rapport de défaut", "Une procédure d'installation de l'environnement de test"],
    correct: 1,
    explanation: "Un cas de test est un ensemble de préconditions, entrées, actions, résultats attendus et postconditions développé pour vérifier une condition de test spécifique."
  },
  {
    id: 30, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une condition de test ?",
    options: ["Une exigence technique pour l'environnement de test", "Un aspect testable d'un composant ou système identifié comme base de test", "Un critère de performance à valider", "Une restriction sur les données de test"],
    correct: 1,
    explanation: "Une condition de test est un aspect testable identifié comme base pour concevoir des cas de test. Elle répond à la question 'Qu'est-ce qui doit être testé ?'"
  },
  {
    id: 31, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la différence entre un test de confirmation et un test de régression ?",
    options: ["Le test de confirmation vérifie la correction d'un défaut spécifique ; le test de régression vérifie qu'aucune régression n'a été introduite", "Le test de confirmation est automatisé ; le test de régression est manuel", "Le test de confirmation est effectué en production ; le test de régression en développement", "Il n'y a pas de différence"],
    correct: 0,
    explanation: "Test de confirmation : re-teste le défaut corrigé pour s'assurer qu'il est bien résolu. Test de régression : teste le reste du système pour s'assurer que la correction n'a pas cassé autre chose."
  },
  {
    id: 32, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation sur les objectifs des tests est correcte ?",
    options: ["L'objectif principal est de prouver que le logiciel ne contient pas de défauts", "Les objectifs peuvent inclure l'évaluation de la qualité, la détection de défauts et la fourniture d'information pour les décisions", "L'objectif est toujours de certifier le logiciel", "L'objectif est uniquement d'exécuter des cas de test"],
    correct: 1,
    explanation: "Les objectifs des tests peuvent varier : évaluer la qualité, trouver des défauts, réduire les risques, vérifier la conformité, fournir des informations aux décideurs, etc."
  },
  {
    id: 33, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Selon l'ISTQB, qu'est-ce que la qualité d'un logiciel ?",
    options: ["L'absence totale de défauts", "Le degré auquel un composant ou système satisfait les exigences stipulées et les besoins/attentes", "Le nombre de fonctionnalités implémentées", "La performance du logiciel"],
    correct: 1,
    explanation: "La qualité est le degré auquel un composant ou système satisfait les exigences stipulées et/ou les besoins et attentes des utilisateurs et/ou clients."
  },
  {
    id: 34, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'implique le principe 'Tester tôt' (Early Testing) en pratique ?",
    options: ["Commencer les tests de performance dès le début", "Impliquer les testeurs dès la revue des exigences et concevoir les tests tôt dans le cycle", "Automatiser tous les tests avant le codage", "Tester chaque fonctionnalité dès qu'elle est codée"],
    correct: 1,
    explanation: "Tester tôt signifie commencer les activités de test dès que possible : revue des exigences, conception de tests basés sur les spécifications, même avant que le code soit écrit."
  },
  {
    id: 35, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un oráculo de test (test oracle) ?",
    options: ["Un outil d'automatisation de test", "Une source permettant de déterminer le résultat attendu d'un test", "Un expert en tests", "Un rapport de test automatique"],
    correct: 1,
    explanation: "Un oracle de test est une source (humaine, document, système de référence) permettant de déterminer le résultat attendu et de comparer avec le résultat réel."
  },
  {
    id: 36, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition de la couverture de test ?",
    options: ["Le pourcentage de cas de test exécutés", "Le degré auquel les éléments de couverture ont été exercés par les tests", "Le nombre total de cas de test créés", "Le pourcentage de code couvert"],
    correct: 1,
    explanation: "La couverture de test mesure le degré auquel des éléments de couverture spécifiques (lignes de code, branches, exigences...) ont été exercés par la suite de tests."
  },
  {
    id: 37, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que l'approche shift-left signifie dans le contexte des tests ?",
    options: ["Déplacer les tests vers la gauche de l'interface utilisateur", "Commencer les activités de test plus tôt dans le cycle de vie du développement", "Réduire le nombre de testeurs", "Automatiser tous les tests en premier"],
    correct: 1,
    explanation: "Le shift-left consiste à déplacer les activités de test plus tôt dans le cycle de développement logiciel pour détecter les défauts le plus tôt possible, réduisant ainsi le coût des corrections."
  },
  {
    id: 38, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation sur les défauts est VRAIE ?",
    options: ["Tous les défauts causent des défaillances", "Un défaut peut exister sans causer de défaillance observable", "Les défauts sont toujours introduits pendant le codage", "Les défauts sont toujours détectés par les tests unitaires"],
    correct: 1,
    explanation: "Un défaut peut exister dans le code sans jamais causer de défaillance observable si le code défectueux n'est jamais exécuté, ou si les conditions nécessaires ne sont jamais réunies."
  },
  {
    id: 39, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un produit de travail (work product) de test ?",
    options: ["Uniquement les cas de test", "Tout artéfact produit pendant le processus de test (plan, cas, rapport...)", "Uniquement le rapport de test final", "Uniquement les scripts de test automatisés"],
    correct: 1,
    explanation: "Les produits de travail de test incluent tous les artéfacts : plan de test, charte de test, cas de test, données de test, scripts, rapports d'exécution, rapports de défauts, etc."
  },
  {
    id: 40, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Selon l'ISTQB, qu'est-ce que l'assurance qualité (AQ) ?",
    options: ["L'exécution de tests pour trouver des défauts", "Un ensemble d'activités planifiées et systématiques pour s'assurer que les processus sont adéquats", "La validation finale du logiciel", "Le contrôle qualité du code source"],
    correct: 1,
    explanation: "L'AQ est axée sur les processus (s'assurer que les bons processus sont suivis), tandis que le contrôle qualité (CQ) est axé sur les produits (trouver des défauts dans les artéfacts)."
  },
  {
    id: 41, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans quelle activité de test crée-t-on les suites de tests ?",
    options: ["Analyse", "Conception", "Implémentation", "Exécution"],
    correct: 2,
    explanation: "L'implémentation de test consiste à organiser les cas de test en suites de tests, préparer les données de test, configurer l'environnement et créer les scripts d'automatisation."
  },
  {
    id: 42, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un résultat attendu (expected result) ?",
    options: ["Le résultat réel obtenu lors de l'exécution", "Le comportement prédit par la base de test pour une condition de test donnée", "L'estimation du temps de test", "La probabilité de trouver un défaut"],
    correct: 1,
    explanation: "Le résultat attendu est le comportement prédit (sortie, valeur, état) défini dans la base de test pour des préconditions et entrées données. Il sert à comparer avec le résultat réel."
  },
  {
    id: 43, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un environnement de test ?",
    options: ["L'équipe de test", "L'infrastructure matérielle, logicielle et réseau dans laquelle les tests sont exécutés", "Les documents de test", "Les outils de gestion de test"],
    correct: 1,
    explanation: "L'environnement de test est l'infrastructure (matérielle, logicielle, réseau, données) dans laquelle les tests sont exécutés. Il doit représenter fidèlement l'environnement de production."
  },
  {
    id: 44, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation sur les niveaux d'indépendance des tests est CORRECTE ?",
    options: ["Plus l'indépendance est élevée, plus les tests sont toujours meilleurs", "L'indépendance totale est toujours préférable", "Un niveau d'indépendance plus élevé peut être plus coûteux et nécessite plus de communication", "L'indépendance n'a aucun impact sur la qualité des tests"],
    correct: 2,
    explanation: "Une indépendance élevée peut trouver plus de défauts (moins de biais), mais coûte plus cher et nécessite davantage de communication. L'équilibre optimal dépend du contexte."
  },
  {
    id: 45, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la PRINCIPALE raison pour laquelle les défauts introduits tôt coûtent plus cher à corriger tard ?",
    options: ["Les développeurs oublient le contexte d'origine", "Plus de code et d'artéfacts dépendent du défaut, nécessitant plus de corrections et de tests", "Les testeurs sont moins expérimentés tard dans le projet", "Les outils de débogage sont moins efficaces en fin de projet"],
    correct: 1,
    explanation: "Plus un défaut est détecté tard, plus il y a de code, de documents et de tests qui se basent sur lui et qui doivent être corrigés. Le coût de correction croît exponentiellement."
  },
  // CH1 questions 46-100
  {
    id: 46, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un rapport de défaut (bug report) doit obligatoirement contenir ?",
    options: ["Uniquement le titre du défaut", "La description du défaut, les étapes de reproduction, le résultat réel et le résultat attendu", "Uniquement la sévérité et la priorité", "Uniquement le nom du testeur"],
    correct: 1,
    explanation: "Un rapport de défaut doit contenir : titre, description, étapes de reproduction, résultat réel, résultat attendu, environnement, sévérité, priorité, et toute information permettant l'investigation."
  },
  {
    id: 47, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Le processus de test est-il le même pour tous les projets ?",
    options: ["Oui, l'ISTQB définit un processus universel", "Non, il s'adapte au contexte (taille, complexité, risques, cycle de vie)", "Oui, mais seulement pour les projets Agile", "Non, chaque testeur crée son propre processus"],
    correct: 1,
    explanation: "Principe 6 : Les tests dépendent du contexte. Le processus de test s'adapte au type de projet, à la complexité, aux risques, au modèle de développement et aux contraintes."
  },
  {
    id: 48, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que signifie 'tester le bon produit' par opposition à 'construire le produit correctement' ?",
    options: ["C'est la même chose", "Validation vs Vérification : répondre aux besoins utilisateurs vs respecter les spécifications", "Test fonctionnel vs test non fonctionnel", "Test manuel vs test automatisé"],
    correct: 1,
    explanation: "Validation : tester le bon produit (répond aux besoins réels des utilisateurs). Vérification : construire le produit correctement (conforme aux spécifications définies)."
  },
  {
    id: 49, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la différence entre sévérité et priorité d'un défaut ?",
    options: ["Ce sont des synonymes", "La sévérité mesure l'impact technique ; la priorité mesure l'urgence de correction selon le business", "La sévérité est décidée par le client ; la priorité par le testeur", "La priorité est technique ; la sévérité est business"],
    correct: 1,
    explanation: "Sévérité : impact technique du défaut sur le système. Priorité : urgence de correction selon les priorités business. Un défaut peut être de haute sévérité mais basse priorité (et inversement)."
  },
  {
    id: 50, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'une suite de tests (test suite) ?",
    options: ["Un ensemble de cas de test liés à un seul module", "Un ensemble de cas de test groupés pour être exécutés ensemble", "Un rapport d'exécution de test", "Un ensemble de défauts liés"],
    correct: 1,
    explanation: "Une suite de tests est un ensemble de cas de test groupés pour être exécutés ensemble, généralement parce qu'ils testent une même fonctionnalité ou sont exécutés dans un même contexte."
  },
  {
    id: 51, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans quel document définit-on les objectifs de test, le périmètre et les ressources ?",
    options: ["Le rapport de test", "Le cas de test", "Le plan de test", "La charte de test"],
    correct: 2,
    explanation: "Le plan de test définit les objectifs, le périmètre, l'approche, les ressources, le calendrier et les risques. C'est le document directeur des activités de test."
  },
  {
    id: 52, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une charte de test (test charter) ?",
    options: ["Un document formel décrivant tous les cas de test", "Un document court décrivant l'objectif et l'approche d'une session de test exploratoire", "Un contrat entre testeurs et développeurs", "Un rapport de test de performance"],
    correct: 1,
    explanation: "Une charte de test décrit l'objectif, le périmètre et l'approche d'une session de test exploratoire. Elle guide le testeur sans définir des étapes précises."
  },
  {
    id: 53, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la gestion des tests (test management) ?",
    options: ["L'exécution des cas de test", "La planification, le pilotage, le contrôle et la clôture des activités de test", "La création des outils de test", "La formation des testeurs"],
    correct: 1,
    explanation: "La gestion des tests couvre toutes les activités d'organisation : planifier, surveiller, contrôler et clôturer les activités de test pour atteindre les objectifs définis."
  },
  {
    id: 54, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Selon l'ISTQB, qu'est-ce que le test peut garantir ?",
    options: ["Que le logiciel est parfait", "Que tous les défauts ont été trouvés", "Une réduction de la probabilité que des défauts non découverts restent dans le logiciel", "Que le logiciel est prêt pour la production"],
    correct: 2,
    explanation: "Le test réduit la probabilité que des défauts non découverts restent, mais ne peut pas prouver l'absence totale de défauts (principe 1 : les tests montrent la présence, pas l'absence)."
  },
  {
    id: 55, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la précondition dans un cas de test ?",
    options: ["Le résultat attendu du test", "L'état requis du système et de l'environnement avant l'exécution du test", "Les données d'entrée du test", "La postcondition après le test"],
    correct: 1,
    explanation: "La précondition décrit l'état requis du système et de l'environnement avant d'exécuter le cas de test. Elle garantit la reproductibilité du test."
  },
  {
    id: 56, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une postcondition dans un cas de test ?",
    options: ["L'état du système après l'exécution du test, qu'il réussisse ou échoue", "Le résultat attendu uniquement en cas de succès", "La prochaine action à effectuer", "Le nombre de défauts trouvés"],
    correct: 0,
    explanation: "La postcondition décrit l'état attendu du système et de l'environnement après l'exécution du test, qu'il ait réussi ou échoué."
  },
  {
    id: 57, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un résultat de test (test result) ?",
    options: ["Uniquement le statut pass/fail", "L'évaluation de la conformité d'un objet de test basée sur les résultats d'exécution", "Le rapport final de test", "Le nombre de défauts trouvés"],
    correct: 1,
    explanation: "Un résultat de test est l'évaluation de la conformité de l'objet de test, basée sur la comparaison entre le résultat réel et le résultat attendu de l'exécution des cas de test."
  },
  {
    id: 58, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la documentation de test a pour but principal ?",
    options: ["Augmenter la charge de travail", "Fournir de la transparence, faciliter la communication et permettre la réutilisation", "Satisfaire les auditeurs", "Remplacer la communication verbale"],
    correct: 1,
    explanation: "La documentation de test fournit de la transparence sur l'avancement, facilite la communication entre parties prenantes et permet la réutilisation des artéfacts dans les projets futurs."
  },
  {
    id: 59, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un objet de test (test object) ?",
    options: ["L'outil utilisé pour tester", "Le composant, système ou élément sur lequel les tests sont effectués", "Le document décrivant le test", "La personne qui exécute le test"],
    correct: 1,
    explanation: "L'objet de test est ce qui est testé : un composant, un module, un système, une exigence, un document de conception, etc."
  },
  {
    id: 60, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une approche de test (test approach) ?",
    options: ["L'implémentation de la stratégie de test pour un projet spécifique", "Le plan de test global", "L'outil de gestion des tests", "Le rapport de test final"],
    correct: 0,
    explanation: "L'approche de test est l'implémentation concrète de la stratégie de test pour un projet spécifique, incluant les décisions sur les techniques, niveaux et types de tests à utiliser."
  },
  {
    id: 61, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la PRINCIPALE différence entre les tests statiques et les tests dynamiques ?",
    options: ["Les tests statiques examinent les artéfacts sans exécution ; les tests dynamiques exécutent le code", "Les tests statiques sont manuels ; les tests dynamiques sont automatisés", "Les tests statiques testent les performances ; les tests dynamiques testent les fonctionnalités", "Les tests statiques sont plus coûteux"],
    correct: 0,
    explanation: "Tests statiques : examen des artéfacts (code, spécifications) sans exécution. Tests dynamiques : exécution du code pour observer son comportement."
  },
  {
    id: 62, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la testabilité d'un logiciel ?",
    options: ["Le nombre de tests qu'on peut créer", "Le degré auquel un artéfact peut être testé efficacement et efficacement", "La performance des outils de test", "La documentation des tests"],
    correct: 1,
    explanation: "La testabilité est le degré auquel un composant ou système peut être testé efficacement. Elle est influencée par l'observabilité, la contrôlabilité, la décomposabilité, etc."
  },
  {
    id: 63, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation sur le principe 'Regroupement des défauts' est correcte ?",
    options: ["Les défauts sont uniformément distribués", "Quelques modules contiennent la majorité des défauts, ce qui aide à cibler les tests", "Les défauts se regroupent toujours dans les modules récents", "Le regroupement est constant entre projets"],
    correct: 1,
    explanation: "Le regroupement des défauts signifie que quelques modules concentrent la plupart des défauts. Cette connaissance permet de concentrer les efforts de test sur les zones à risque."
  },
  {
    id: 64, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un test de smoke (smoke test) ?",
    options: ["Un test exhaustif de toutes les fonctionnalités", "Un test superficiel pour vérifier que les fonctionnalités critiques fonctionnent avant des tests plus approfondis", "Un test de performance sous charge", "Un test de sécurité"],
    correct: 1,
    explanation: "Un test de smoke est un test superficiel vérifiant que les fonctionnalités les plus critiques fonctionnent. Il permet de décider si un build mérite d'être testé plus en profondeur."
  },
  {
    id: 65, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans quel contexte les tests basés sur les risques sont-ils particulièrement utiles ?",
    options: ["Quand on a un budget illimité", "Quand les ressources sont limitées et qu'on doit prioriser les tests", "Quand tous les modules ont le même risque", "Quand on teste des logiciels simples"],
    correct: 1,
    explanation: "Les tests basés sur les risques sont utiles quand les ressources sont limitées. On priorise les tests en fonction de la probabilité et de l'impact des défauts potentiels."
  },
  {
    id: 66, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la revue (review) dans le contexte des tests statiques ?",
    options: ["L'exécution automatique des tests", "Un examen d'un artéfact par une ou plusieurs personnes pour identifier des défauts ou améliorer la qualité", "Un rapport de défaut", "Une réunion de planification"],
    correct: 1,
    explanation: "Une revue est un examen d'un artéfact (exigence, code, design) par des personnes pour identifier des défauts, des ambiguïtés ou des améliorations possibles, sans exécuter le code."
  },
  {
    id: 67, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un test de régression ?",
    options: ["Un test effectué après une correction pour vérifier que la correction a fonctionné", "Un test pour vérifier qu'une modification n'a pas introduit de nouveaux défauts dans les parties non modifiées", "Un test effectué uniquement en production", "Un test de performance sur d'anciennes fonctionnalités"],
    correct: 1,
    explanation: "Le test de régression vérifie que les modifications (corrections, nouvelles fonctionnalités, refactoring) n'ont pas introduit de nouveaux défauts dans les parties non modifiées du système."
  },
  {
    id: 68, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que l'analyse d'impact des tests ?",
    options: ["L'analyse du nombre de tests nécessaires", "L'identification des tests affectés par un changement dans le système sous test", "L'évaluation de la performance des tests", "L'analyse des coûts des tests"],
    correct: 1,
    explanation: "L'analyse d'impact identifie quels tests doivent être re-exécutés suite à des modifications, en déterminant quelles parties du système ont été affectées par les changements."
  },
  {
    id: 69, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que signifie 'test first' dans le développement piloté par les tests (TDD) ?",
    options: ["Tester avant de déployer", "Écrire les tests avant d'écrire le code de production", "Prioriser les tests critiques", "Exécuter les tests en premier chaque matin"],
    correct: 1,
    explanation: "Dans le TDD (Test-Driven Development), les tests sont écrits avant le code de production. Le code est ensuite développé pour faire passer les tests (cycle Red-Green-Refactor)."
  },
  {
    id: 70, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans l'ATDD (Acceptance Test-Driven Development), qui définit les tests d'acceptance ?",
    options: ["Uniquement les testeurs", "Uniquement les développeurs", "Collectivement par les développeurs, testeurs et représentants business", "Uniquement le client"],
    correct: 2,
    explanation: "Dans l'ATDD, les tests d'acceptance sont définis collectivement par les développeurs, testeurs et représentants business (product owner) avant le développement."
  },
  {
    id: 71, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le BDD (Behavior-Driven Development) utilise pour définir les tests ?",
    options: ["Des diagrammes UML", "Un langage naturel structuré (Gherkin : Given/When/Then)", "Des scripts Python", "Des matrices de décision"],
    correct: 1,
    explanation: "Le BDD utilise un langage naturel structuré (souvent Gherkin avec Given/When/Then) pour décrire le comportement attendu, compréhensible par toutes les parties prenantes."
  },
  {
    id: 72, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un testeur expérimenté selon l'ISTQB ?",
    options: ["Quelqu'un qui a un certificat ISTQB", "Quelqu'un ayant une expérience pratique significative dans les activités de test", "Quelqu'un qui connaît tous les outils de test", "Quelqu'un qui travaille depuis plus de 10 ans"],
    correct: 1,
    explanation: "L'ISTQB définit un testeur expérimenté par son expérience pratique dans les activités de test, sa compréhension des processus et sa capacité à appliquer les techniques appropriées."
  },
  {
    id: 73, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition de la qualité du processus (process quality) ?",
    options: ["La qualité des tests uniquement", "Le degré auquel un ensemble d'activités intégrant leurs attributs satisfait les exigences ou besoins", "La qualité de la documentation", "La qualité des outils"],
    correct: 1,
    explanation: "La qualité du processus se réfère au degré auquel un processus satisfait les exigences définies, ce qui influence indirectement la qualité du produit résultant."
  },
  {
    id: 74, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le risque qualité (quality risk) ?",
    options: ["Le risque que les testeurs manquent de compétences", "Un risque lié à une caractéristique de qualité du produit qui, si défaillante, pourrait causer un problème", "Le risque que le projet dépasse le budget", "Le risque de ne pas avoir assez de cas de test"],
    correct: 1,
    explanation: "Un risque qualité est un risque lié à une caractéristique de qualité (performance, sécurité, fiabilité...) dont la défaillance potentielle justifie des tests ciblés."
  },
  {
    id: 75, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un défaut de type 'erreur d'omission' ?",
    options: ["Un défaut dû à une erreur de calcul", "Un défaut résultant de l'oubli d'implémenter une exigence", "Un défaut dans la documentation uniquement", "Un défaut d'interface entre modules"],
    correct: 1,
    explanation: "Une erreur d'omission survient lorsqu'une fonctionnalité requise n'a pas été implémentée, par opposition à une erreur de commission (quelque chose d'incorrect a été implémenté)."
  },
  {
    id: 76, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition de 'efficacité des tests' (test efficiency) ?",
    options: ["Le nombre de tests exécutés par heure", "La relation entre les ressources utilisées pour les tests et les résultats obtenus", "Le pourcentage de cas de test réussis", "Le temps économisé grâce aux tests automatisés"],
    correct: 1,
    explanation: "L'efficacité des tests mesure la relation entre les ressources consommées (temps, coût, personnel) et les résultats obtenus (défauts trouvés, risques réduits)."
  },
  {
    id: 77, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition de 'efficience des tests' (test effectiveness) ?",
    options: ["L'efficacité est le même concept que l'efficience", "Le degré auquel les tests atteignent leurs objectifs (trouver les bons défauts)", "Le nombre de tests automatisés vs manuels", "La vitesse d'exécution des tests"],
    correct: 1,
    explanation: "L'efficacité des tests mesure dans quelle mesure les tests atteignent leurs objectifs définis : identifier les défauts importants, couvrir les risques, valider les exigences."
  },
  {
    id: 78, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans quel contexte les tests d'acceptance sont-ils principalement effectués ?",
    options: ["Au niveau des composants individuels", "Au niveau du système complet pour valider qu'il répond aux besoins des utilisateurs finaux", "Uniquement par des testeurs techniques", "Au niveau des interfaces entre composants"],
    correct: 1,
    explanation: "Les tests d'acceptance (TA) valident que le système complet répond aux besoins et critères d'acceptance définis par les utilisateurs finaux ou le client."
  },
  {
    id: 79, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que signifie 'tester jusqu'à extinction' (test to extinction) ?",
    options: ["Tester jusqu'à ce qu'aucun nouveau défaut ne soit trouvé avec les tests courants", "Tester jusqu'à ce que le budget soit épuisé", "Tester chaque fonctionnalité exhaustivement", "Arrêter les tests quand la date limite arrive"],
    correct: 0,
    explanation: "Tester jusqu'à extinction signifie continuer jusqu'à ce que les tests existants ne trouvent plus de nouveaux défauts — illustrant le paradoxe du pesticide (principe 5)."
  },
  {
    id: 80, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'un projet de test pilote ?",
    options: ["Le premier test effectué dans un projet", "Un projet de taille réduite utilisé pour évaluer et affiner une approche ou un outil avant déploiement à grande échelle", "Un test effectué par des pilotes", "Le test le plus important du projet"],
    correct: 1,
    explanation: "Un projet pilote est utilisé pour évaluer une approche, un processus ou un outil dans un contexte réel mais limité, avant de le déployer à grande échelle."
  },
  {
    id: 81, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le retour sur investissement (ROI) des tests ?",
    options: ["Le nombre de défauts trouvés par euro dépensé", "La valeur créée par les activités de test comparée aux coûts engagés", "La différence entre le coût des tests et le coût des défauts en production", "Le pourcentage de temps économisé"],
    correct: 1,
    explanation: "Le ROI des tests mesure la valeur créée (réduction des coûts de correction tardive, réduction des incidents en production) comparée aux coûts des activités de test."
  },
  {
    id: 82, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un défaut latent ?",
    options: ["Un défaut qui apparaît seulement dans certaines conditions ou environnements", "Un défaut facile à corriger", "Un défaut uniquement dans la documentation", "Un défaut dans les tests eux-mêmes"],
    correct: 0,
    explanation: "Un défaut latent existe dans le code mais ne se manifeste que sous certaines conditions spécifiques (entrées particulières, charge, configuration)."
  },
  {
    id: 83, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Selon l'ISTQB, qu'est-ce qui contribue à une communication efficace entre testeurs et développeurs ?",
    options: ["Les testeurs doivent toujours avoir raison", "Une approche collaborative, le respect mutuel et une communication factuelle sur les défauts", "Les développeurs ne doivent pas être impliqués dans les tests", "Les testeurs doivent rapporter tous les défauts directement au management"],
    correct: 1,
    explanation: "Une communication efficace repose sur la collaboration, le respect mutuel, la communication factuelle et constructive des défauts, sans blâme ni antagonisme."
  },
  {
    id: 84, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que l'analyse de cause racine (root cause analysis) dans le contexte des défauts ?",
    options: ["Trouver quel testeur a manqué le défaut", "Identifier la cause fondamentale qui a conduit à l'introduction du défaut", "Compter le nombre de défauts par module", "Classer les défauts par sévérité"],
    correct: 1,
    explanation: "L'analyse de cause racine identifie la cause fondamentale (processus, formation, outils) qui a conduit à l'introduction du défaut, pour prévenir les défauts similaires futurs."
  },
  {
    id: 85, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que signifie 'les tests sont context-dependent' (dépendent du contexte) ?",
    options: ["Les tests varient selon la taille de l'équipe", "L'approche de test appropriée dépend du type de logiciel, des risques, du cycle de vie et d'autres facteurs", "Les tests sont différents selon le pays", "Les tests dépendent uniquement du budget"],
    correct: 1,
    explanation: "Les tests s'adaptent au contexte : tester un logiciel médical diffère de tester un jeu mobile. Le contexte inclut le domaine, les risques, le cycle de vie, les contraintes légales, etc."
  },
  {
    id: 86, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un rapport de synthèse de test (test summary report) ?",
    options: ["Un rapport quotidien d'exécution", "Un document de synthèse résumant les activités de test et les résultats pour les parties prenantes", "Un rapport technique détaillé", "Un rapport de défauts uniquement"],
    correct: 1,
    explanation: "Le rapport de synthèse résume les activités de test, les résultats (cas exécutés, réussis, échoués), les défauts, les risques résiduels et les recommandations pour les décideurs."
  },
  {
    id: 87, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition d'une exigence de test (test requirement) ?",
    options: ["Une exigence imposée au logiciel à tester", "Une condition ou capacité qui doit être satisfaite ou possédée par un système ou composant", "Un besoin spécifique pour l'environnement de test", "Une fonctionnalité attendue du logiciel"],
    correct: 1,
    explanation: "Une exigence de test peut être fonctionnelle ou non-fonctionnelle, définissant ce que le système doit accomplir ou les caractéristiques qu'il doit posséder pour être validé."
  },
  {
    id: 88, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la différence entre test basé sur les spécifications et test basé sur la structure ?",
    options: ["Pas de différence", "Test basé sur spécifications (boîte noire) derive les tests des exigences ; test basé sur structure (boîte blanche) utilise la structure interne du code", "Test basé spécifications est manuel ; test basé structure est automatisé", "Test basé spécifications est plus coûteux"],
    correct: 1,
    explanation: "Test basé sur spécifications (boîte noire) : cas de test dérivés des exigences/comportements externes. Test basé sur structure (boîte blanche) : cas de test dérivés de la structure interne du code."
  },
  {
    id: 89, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un artéfact de test (test artifact) ?",
    options: ["Un outil de test obsolète", "Tout produit de travail résultant des activités de test", "Un défaut ancien", "Une version obsolète du plan de test"],
    correct: 1,
    explanation: "Un artéfact de test est tout produit de travail créé lors des activités de test : plan, cas de test, données, scripts, rapports, journaux d'exécution, etc."
  },
  {
    id: 90, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle est la définition de la maintenance des tests (test maintenance) ?",
    options: ["La maintenance de l'environnement de test", "L'adaptation des tests suite aux changements dans le logiciel ou l'environnement", "La maintenance des outils de test", "L'archivage des anciens tests"],
    correct: 1,
    explanation: "La maintenance des tests consiste à adapter les cas de test, scripts et données suite aux changements dans le logiciel, l'environnement ou les exigences."
  },
  {
    id: 91, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la décomposition des tests (test decomposition) ?",
    options: ["La suppression de cas de test redondants", "Le processus de subdivision d'une condition de test en éléments plus petits", "La décomposition du plan de test", "La décomposition du code pour faciliter les tests"],
    correct: 1,
    explanation: "La décomposition de test consiste à subdiviser des conditions de test complexes en éléments plus petits et testables, facilitant la conception de cas de test précis."
  },
  {
    id: 92, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans le contexte ISTQB, qu'est-ce que la revue technique (technical review) ?",
    options: ["Une revue du code source uniquement", "Une revue formelle réalisée par des pairs techniques pour évaluer la conformité aux spécifications techniques", "Une présentation des tests au management", "Une évaluation de la performance de l'équipe"],
    correct: 1,
    explanation: "Une revue technique est conduite par des pairs techniques pour évaluer un artéfact (architecture, design, code) par rapport aux spécifications et bonnes pratiques techniques."
  },
  {
    id: 93, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que le niveau de test (test level) ?",
    options: ["La complexité des cas de test", "Un groupe d'activités de test organisées et gérées ensemble (unitaire, intégration, système, acceptance)", "La sévérité des défauts", "L'expérience du testeur"],
    correct: 1,
    explanation: "Un niveau de test est un groupe d'activités de test organisé par rapport à la structure du cycle de développement : tests unitaires (composants), intégration, système, acceptance."
  },
  {
    id: 94, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un critère de suspension de test ?",
    options: ["Une condition qui déclenche l'arrêt temporaire des tests", "Une condition de fin de test", "Un défaut bloquant", "Un risque non couvert"],
    correct: 0,
    explanation: "Les critères de suspension définissent quand interrompre temporairement les tests (ex: défaut bloquant critique découvert, environnement instable) pour les reprendre une fois le problème résolu."
  },
  {
    id: 95, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'un critère de reprise de test ?",
    options: ["La condition pour recommencer les tests après suspension", "Le critère pour commencer les tests de régression", "La condition pour démarrer un nouveau cycle de test", "Un critère de performance"],
    correct: 0,
    explanation: "Les critères de reprise définissent les conditions à satisfaire pour reprendre les tests après une suspension (ex: défaut bloquant corrigé, environnement stabilisé)."
  },
  {
    id: 96, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la matrice de traçabilité des tests ?",
    options: ["Un tableau de bord des performances", "Un document qui établit les liens entre les exigences, les cas de test et les résultats", "Un rapport de défauts", "Un planning de test"],
    correct: 1,
    explanation: "La matrice de traçabilité relie les exigences aux cas de test et aux résultats, permettant de visualiser la couverture et l'impact des défauts sur les exigences."
  },
  {
    id: 97, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Dans l'ISTQB CTFL v4.0, combien de principes de test sont définis ?",
    options: ["5", "6", "7", "8"],
    correct: 2,
    explanation: "L'ISTQB CTFL v4.0 définit 7 principes de test : 1) Tests montrent présence de défauts, 2) Tests exhaustifs impossibles, 3) Tester tôt, 4) Regroupement défauts, 5) Paradoxe pesticide, 6) Contexte-dépendant, 7) Illusion absence d'erreurs."
  },
  {
    id: 98, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce que la revue informelle se distingue des autres types de revues ?",
    options: ["Elle est plus chère", "Elle n'a pas de processus documenté ni de résultats formels obligatoires", "Elle ne peut détecter aucun défaut", "Elle est uniquement réalisée par des experts externes"],
    correct: 1,
    explanation: "La revue informelle n'a pas de processus formel défini, pas d'enregistrement obligatoire. Elle peut être aussi simple qu'un collègue qui relit votre travail."
  },
  {
    id: 99, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Qu'est-ce qu'une inspection dans le contexte des revues ?",
    options: ["Le type de revue le moins formel", "Le type de revue le plus formel, avec un processus défini, des rôles précis et des métriques", "Une revue de code automatisée", "Une vérification de conformité légale"],
    correct: 1,
    explanation: "L'inspection est le type de revue le plus formel : processus bien défini, rôles précis (auteur, modérateur, réviseurs, scribe), critères d'entrée/sortie, métriques et rapport formel."
  },
  {
    id: 100, chapter: 1, chapterName: "Fondamentaux des tests",
    question: "Quelle affirmation sur l'état d'esprit d'un testeur est CORRECTE selon l'ISTQB ?",
    options: ["Le testeur doit être hostile envers les développeurs", "Le testeur doit avoir de la curiosité, pessimisme constructif, attention aux détails et capacité de communication", "Le testeur doit approuver tout le code", "Le testeur doit éviter de communiquer avec les développeurs"],
    correct: 1,
    explanation: "L'état d'esprit idéal du testeur inclut : curiosité, pessimisme constructif (chercher des problèmes), attention aux détails, capacité à communiquer constructivement les défauts."
  },
  // ─── CHAPITRE 2 : TESTS ET CYCLE DE VIE DU LOGICIEL (75 questions) ───
  {
    id: 101, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le modèle en V, à quel niveau de test correspond le test de composants ?",
    options: ["Test système", "Test d'intégration", "Test de composant (unitaire)", "Test d'acceptance"],
    correct: 2,
    explanation: "Dans le modèle en V, le test de composant correspond à la phase de codage/implémentation. L'intégration correspond à la conception architecturale, le système à la spécification système, l'acceptance aux exigences."
  },
  {
    id: 102, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la caractéristique principale du modèle de développement en cascade ?",
    options: ["Itérations courtes avec livraisons fréquentes", "Phases séquentielles où chaque phase doit être complétée avant de passer à la suivante", "Développement et test simultanés", "Pas de documentation formelle"],
    correct: 1,
    explanation: "Le modèle en cascade est séquentiel : chaque phase (exigences, design, implémentation, test, déploiement) est complétée avant de passer à la suivante. Peu flexible aux changements."
  },
  {
    id: 103, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre un modèle de développement itératif et incrémental ?",
    options: ["Ils sont identiques", "Itératif : le système est développé en cycles répétés ; Incrémental : le système est construit par ajouts successifs de fonctionnalités", "Itératif est plus rapide qu'incrémental", "Incrémental ne teste pas"],
    correct: 1,
    explanation: "Itératif : cycles de développement répétés avec raffinement. Incrémental : ajouts successifs de tranches de fonctionnalités jusqu'au produit complet. Souvent combinés (Agile)."
  },
  {
    id: 104, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un modèle de développement Agile, comment les tests s'intègrent-ils ?",
    options: ["Les tests sont effectués uniquement à la fin du sprint", "Les tests sont intégrés tout au long du sprint, dès le début", "Les tests sont effectués uniquement par des testeurs dédiés", "Les tests sont optionnels en Agile"],
    correct: 1,
    explanation: "En Agile, les tests sont intégrés tout au long du sprint : les testeurs participent dès la planification, les développeurs font des TDD, et les tests sont exécutés en continu."
  },
  {
    id: 105, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le TDD (Test-Driven Development) ?",
    options: ["Une méthode où les tests sont écrits après le code", "Une méthode où les tests unitaires sont écrits avant le code de production", "Une méthode d'automatisation des tests", "Une méthode de test de performance"],
    correct: 1,
    explanation: "TDD : 1) Écrire un test qui échoue (Red), 2) Écrire le code minimal pour faire passer le test (Green), 3) Refactoriser le code (Refactor). Cycle Red-Green-Refactor."
  },
  {
    id: 106, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE caractéristique de l'ATDD (Acceptance Test-Driven Development) ?",
    options: ["Les tests sont écrits après le développement", "Les tests d'acceptance sont définis avant le développement, en collaboration avec toutes les parties prenantes", "Seuls les testeurs définissent les tests", "L'accent est mis sur les tests de performance"],
    correct: 1,
    explanation: "ATDD : les critères d'acceptance sont définis AVANT le développement, collaborativement par développeurs, testeurs et business. Ces critères guident le développement."
  },
  {
    id: 107, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Comment DevOps impacte-t-il les pratiques de test ?",
    options: ["DevOps élimine le besoin de tests formels", "DevOps favorise l'intégration continue, les tests automatisés fréquents et le feedback rapide", "DevOps sépare complètement développement et tests", "DevOps ralentit les activités de test"],
    correct: 1,
    explanation: "DevOps intègre développement, test et opérations avec CI/CD, automatisation des tests, monitoring et feedback continu, permettant des livraisons plus fréquentes et fiables."
  },
  {
    id: 108, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que l'intégration continue (CI) implique pour les tests ?",
    options: ["Des tests uniquement à la fin du projet", "L'exécution automatique des tests à chaque intégration de code, fournissant un feedback rapide", "Des tests uniquement le vendredi", "L'élimination des tests manuels"],
    correct: 1,
    explanation: "Dans la CI, les tests sont automatiquement exécutés à chaque commit ou merge, fournissant un feedback immédiat sur la qualité du code et détectant les régressions rapidement."
  },
  {
    id: 109, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que signifie 'shift-left' dans le contexte de DevOps et Agile ?",
    options: ["Déplacer les tests en fin de projet", "Anticiper les activités de test plus tôt dans le cycle de développement", "Réduire le nombre de testeurs", "Utiliser uniquement des outils open-source"],
    correct: 1,
    explanation: "Le shift-left consiste à avancer les activités de test plus tôt dans le SDLC, pour détecter les défauts plus tôt et moins cher, en impliquant les testeurs dès les exigences."
  },
  {
    id: 110, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce qu'une rétrospective (retrospective) dans le contexte Agile ?",
    options: ["Une revue de code formelle", "Une réunion à la fin d'une itération pour identifier les améliorations du processus", "Un rapport de test final", "Une présentation aux clients"],
    correct: 1,
    explanation: "La rétrospective est une réunion d'amélioration continue tenue à la fin de chaque sprint/itération pour analyser ce qui a bien/mal fonctionné et planifier des améliorations."
  },
  {
    id: 111, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le modèle en V, à quoi correspondent les tests d'intégration ?",
    options: ["Aux exigences du système", "À la spécification architecturale/conception de haut niveau", "À la conception détaillée (bas niveau)", "Au codage"],
    correct: 1,
    explanation: "Dans le modèle en V, les tests d'intégration correspondent à la conception architecturale (haut niveau). Ils vérifient les interfaces et interactions entre composants intégrés."
  },
  {
    id: 112, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de composants (TC) teste principalement ?",
    options: ["L'intégration entre modules", "Le comportement d'un module ou composant de manière isolée", "Le système dans son ensemble", "La satisfaction des utilisateurs finaux"],
    correct: 1,
    explanation: "Le test de composants (ou test unitaire) vérifie le comportement d'un composant ou module isolé, en utilisant des stubs et des drivers pour simuler les dépendances."
  },
  {
    id: 113, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce qu'un stub dans le contexte des tests d'intégration ?",
    options: ["Un rapport d'erreur", "Un composant de remplacement simulant un composant appelé (en aval)", "Un outil d'automatisation", "Un type de cas de test"],
    correct: 1,
    explanation: "Un stub remplace un composant en aval (appelé) qui n'est pas encore disponible. Il retourne des réponses prédéfinies pour permettre de tester le composant appelant."
  },
  {
    id: 114, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce qu'un driver dans le contexte des tests d'intégration ?",
    options: ["Un pilote automatique pour les tests", "Un composant de remplacement simulant le composant appelant (en amont)", "Un outil de gestion des tests", "Un testeur expérimenté"],
    correct: 1,
    explanation: "Un driver remplace le composant en amont (appelant) pour tester un composant isolé. Il appelle le composant sous test et vérifie ses sorties."
  },
  {
    id: 115, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre l'intégration ascendante (bottom-up) et descendante (top-down) ?",
    options: ["Pas de différence pratique", "Bottom-up intègre d'abord les composants de bas niveau ; top-down commence par les composants de haut niveau", "Bottom-up utilise des stubs ; top-down utilise des drivers", "Bottom-up est plus rapide"],
    correct: 1,
    explanation: "Bottom-up : intégration depuis les composants de bas niveau vers le haut (nécessite des drivers). Top-down : depuis le haut vers le bas (nécessite des stubs). Big bang : tout intégrer d'un coup."
  },
  {
    id: 116, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test système (TS) vérifie ?",
    options: ["Les composants individuels", "Le comportement du système intégré dans son ensemble, par rapport aux spécifications", "Uniquement les interfaces", "La satisfaction des utilisateurs finaux"],
    correct: 1,
    explanation: "Le test système vérifie le comportement du système complet (ou d'une grande partie) en tant qu'entité, par rapport aux spécifications système et non-fonctionnelles."
  },
  {
    id: 117, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'acceptance (TA) vérifie principalement ?",
    options: ["Les performances du système", "Que le système satisfait les critères d'acceptance définis et les besoins des utilisateurs/clients", "La sécurité du système", "L'intégration des composants"],
    correct: 1,
    explanation: "Le test d'acceptance vérifie que le système répond aux critères d'acceptance définis avec les parties prenantes et est prêt pour la mise en production ou la livraison."
  },
  {
    id: 118, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre le test d'acceptance opérationnel (OAT) et le test d'acceptance utilisateur (UAT) ?",
    options: ["Ils sont identiques", "UAT valide les fonctionnalités avec les utilisateurs ; OAT valide l'opérabilité du système (backups, déploiement)", "OAT est plus formel que UAT", "UAT teste les performances"],
    correct: 1,
    explanation: "UAT : validation par les utilisateurs que le système répond à leurs besoins fonctionnels. OAT : validation par les équipes opérationnelles que le système peut être maintenu et opéré (sauvegardes, déploiement, monitoring)."
  },
  {
    id: 119, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de contrat (contract acceptance testing) ?",
    options: ["Un test juridique", "Un test vérifiant que le système satisfait les spécifications définies dans un contrat", "Un test de performance contractuel", "Un type de test d'interface"],
    correct: 1,
    explanation: "Le test d'acceptance contractuel vérifie que le système respecte les exigences définies dans un contrat entre client et fournisseur."
  },
  {
    id: 120, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test alpha ?",
    options: ["Le premier test effectué dans le projet", "Un test effectué par les développeurs", "Un test effectué par des utilisateurs sélectionnés dans les locaux du développeur, avant la livraison", "Un test de performance"],
    correct: 2,
    explanation: "Le test alpha est effectué par des utilisateurs sélectionnés chez le développeur (ou dans un environnement contrôlé), avant la livraison au client. Il précède le test bêta."
  },
  {
    id: 121, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test bêta ?",
    options: ["Le deuxième test effectué dans le projet", "Un test effectué par des utilisateurs réels dans leur propre environnement, avant la sortie officielle", "Un test de sécurité", "Un test interne"],
    correct: 1,
    explanation: "Le test bêta est effectué par des utilisateurs réels dans leur propre environnement (hors site), avant la sortie officielle du produit. Il suit le test alpha."
  },
  {
    id: 122, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test fonctionnel évalue ?",
    options: ["La vitesse du système", "Ce que le système fait (comportement et fonctionnalités par rapport aux exigences fonctionnelles)", "La structure interne du code", "La fiabilité à long terme"],
    correct: 1,
    explanation: "Le test fonctionnel évalue ce que fait le système : ses fonctionnalités, comportements, traitements et sorties en réponse à des entrées données, selon les exigences fonctionnelles."
  },
  {
    id: 123, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test non-fonctionnel évalue ?",
    options: ["Les fonctionnalités manquantes", "Comment le système se comporte (performance, sécurité, utilisabilité, fiabilité...)", "Les interfaces uniquement", "Le code source"],
    correct: 1,
    explanation: "Le test non-fonctionnel évalue comment le système se comporte : performance, charge, sécurité, utilisabilité, fiabilité, maintenabilité, portabilité (norme ISO 25010)."
  },
  {
    id: 124, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle norme définit les caractéristiques de qualité pour les tests non-fonctionnels ?",
    options: ["ISO 9001", "ISO 25010", "IEEE 829", "ISO 27001"],
    correct: 1,
    explanation: "ISO 25010 (SQuaRE - System and Software Quality Requirements and Evaluation) définit les caractéristiques de qualité du produit logiciel utilisées comme base pour les tests non-fonctionnels."
  },
  {
    id: 125, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de boîte blanche (white-box testing) ?",
    options: ["Un test effectué sans connaissance du code", "Un test basé sur la structure interne du code (chemins, branches, instructions)", "Un test uniquement des interfaces", "Un test sans automatisation"],
    correct: 1,
    explanation: "Le test boîte blanche utilise la connaissance de la structure interne du code (chemins d'exécution, branches, conditions) pour concevoir les cas de test."
  },
  {
    id: 126, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de boîte noire (black-box testing) ?",
    options: ["Un test effectué dans une salle sans lumière", "Un test basé sur les spécifications/comportements externes, sans connaissance de la structure interne", "Un test uniquement nocturne", "Un test de sécurité"],
    correct: 1,
    explanation: "Le test boîte noire derive les cas de test uniquement des spécifications (comportements externes), sans aucune connaissance de la structure interne du code."
  },
  {
    id: 127, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE caractéristique des tests de confirmation (re-test) ?",
    options: ["Tester de nouvelles fonctionnalités", "Re-exécuter les cas de test qui ont échoué précédemment pour confirmer la correction du défaut", "Tester toutes les fonctionnalités après un changement", "Tester la performance après correction"],
    correct: 1,
    explanation: "Le test de confirmation re-exécute les cas de test spécifiques qui avaient révélé le défaut, pour confirmer que la correction a résolu le problème."
  },
  {
    id: 128, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE caractéristique des tests de régression ?",
    options: ["Tester uniquement les nouvelles fonctionnalités", "Vérifier qu'une modification n'a pas introduit de nouveaux défauts dans les parties non modifiées", "Tester la conformité aux exigences", "Tester uniquement les défauts corrigés"],
    correct: 1,
    explanation: "Le test de régression vérifie que les modifications n'ont pas régressé (cassé) des fonctionnalités qui fonctionnaient correctement avant le changement."
  },
  {
    id: 129, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de maintenance ?",
    options: ["Des tests effectués pendant la maintenance du système en production", "Des tests effectués sur un système existant après des modifications (corrections, adaptations, perfectionnements)", "Des tests de l'environnement de test", "Des tests de performance réguliers"],
    correct: 1,
    explanation: "Le test de maintenance est déclenché par des modifications apportées à un système en production : corrections de défauts, adaptations à de nouveaux environnements, ajout de fonctionnalités."
  },
  {
    id: 130, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est une cause typique déclenchant des tests de maintenance ?",
    options: ["L'ajout de nouveaux testeurs", "Une migration vers un nouveau système d'exploitation, une correction de défaut critique, ou une amélioration fonctionnelle", "Le changement de méthodologie de test", "L'expiration des licences logicielles"],
    correct: 1,
    explanation: "Les déclencheurs de maintenance incluent : corrections de défauts, adaptations à nouveau OS/hardware, perfectionnements fonctionnels, retrait/migration d'un composant."
  },
  {
    id: 131, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans quelle approche de développement les tests sont-ils écrits en même temps que les exigences, sous forme de scénarios Given/When/Then ?",
    options: ["Modèle en cascade", "TDD", "BDD (Behavior-Driven Development)", "Modèle en V"],
    correct: 2,
    explanation: "BDD utilise des scénarios Given/When/Then (Gherkin) pour définir les comportements attendus, compréhensibles par toutes les parties prenantes, qui deviennent des tests automatisés."
  },
  {
    id: 132, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un projet Agile, qu'est-ce qu'une 'définition du terminé' (Definition of Done) ?",
    options: ["La fin du projet", "Un ensemble de critères qu'une user story ou un incrément doit satisfaire pour être considéré terminé", "Le rapport de test final", "Le critère de sortie du sprint"],
    correct: 1,
    explanation: "La Definition of Done (DoD) est un ensemble partagé de critères (incluant tests passés, couverture de code, revue) qu'un élément doit satisfaire pour être considéré 'done'."
  },
  {
    id: 133, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre un modèle de développement séquentiel et itératif ?",
    options: ["Pas de différence", "Séquentiel : phases linéaires sans retour ; Itératif : cycles répétés avec possibilité d'adapter et d'améliorer", "Séquentiel est plus moderne", "Itératif ne génère pas de documentation"],
    correct: 1,
    explanation: "Modèles séquentiels (cascade, V) : phases sans chevauchement ni retour. Modèles itératifs (Agile, Spiral) : cycles répétés permettant l'adaptation et l'amélioration continue."
  },
  {
    id: 134, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le modèle Spiral, qu'est-ce qui caractérise chaque cycle ?",
    options: ["Chaque cycle ajoute une fonctionnalité", "Chaque cycle évalue les risques, développe un prototype et planifie le cycle suivant", "Chaque cycle est identique au précédent", "Chaque cycle teste une partie différente"],
    correct: 1,
    explanation: "Le modèle Spiral combine développement itératif et gestion des risques : chaque cycle évalue les risques, développe/prototype, valide et planifie le cycle suivant."
  },
  {
    id: 135, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE différence entre tests de système et tests d'intégration ?",
    options: ["Pas de différence", "Tests d'intégration : interactions entre composants ; Tests système : comportement du système complet", "Tests système sont plus rapides", "Tests d'intégration nécessitent plus de ressources"],
    correct: 1,
    explanation: "Tests d'intégration : vérifient les interactions et interfaces entre composants intégrés. Tests système : vérifient le comportement du système entier par rapport aux spécifications."
  },
  {
    id: 136, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que l'intégration continue (CI) vise à accomplir ?",
    options: ["Intégrer toutes les fonctionnalités en une seule fois", "Intégrer fréquemment le code (souvent plusieurs fois par jour) avec vérification automatique", "Intégrer uniquement les modules critiques", "Intégrer les tests manuels avec les tests automatisés"],
    correct: 1,
    explanation: "La CI consiste à intégrer fréquemment le code dans un dépôt partagé, avec construction et tests automatiques à chaque intégration, pour détecter rapidement les problèmes d'intégration."
  },
  {
    id: 137, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que la livraison continue (CD) ajoute à l'intégration continue ?",
    options: ["Plus de tests automatisés", "L'automatisation du processus de déploiement jusqu'à un environnement de pré-production ou production", "Plus de documentation", "Une équipe de test plus grande"],
    correct: 1,
    explanation: "La livraison continue (CD) automatise le pipeline de déploiement jusqu'à un environnement de staging ou production, permettant une mise en production potentiellement à tout moment."
  },
  {
    id: 138, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test exploratoire est particulièrement adapté à trouver ?",
    options: ["Des défauts prévisibles définis dans les spécifications", "Des défauts inattendus non couverts par les tests formels, grâce à la créativité et l'expérience du testeur", "Des problèmes de performance uniquement", "Des défauts de sécurité uniquement"],
    correct: 1,
    explanation: "Le test exploratoire est efficace pour trouver des défauts inattendus, grâce à la liberté du testeur d'explorer le système basé sur son expérience et intuition."
  },
  {
    id: 139, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le modèle en V, quelle relation existe-t-il entre les phases de gauche et de droite ?",
    options: ["Pas de relation", "Chaque phase de gauche (développement) correspond à un niveau de test de droite (test)", "Les phases gauche sont plus importantes", "Les phases droite sont exécutées avant les gauche"],
    correct: 1,
    explanation: "Dans le modèle en V, chaque phase de développement (gauche) a sa phase de test correspondante (droite) : exigences→acceptance, design→système, architecture→intégration, codage→composant."
  },
  {
    id: 140, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE limite du modèle en cascade pour les tests ?",
    options: ["Trop de tests sont effectués", "Les tests ne commencent qu'après la fin du développement, retardant la détection des défauts", "Le modèle est trop complexe", "Les tests sont trop courts"],
    correct: 1,
    explanation: "Dans le modèle en cascade, les tests formels commencent tard, après que tout le développement soit terminé, ce qui rend la correction des défauts très coûteuse."
  },
  {
    id: 141, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que la décomposition des tests en niveaux (test levels) permet ?",
    options: ["Une meilleure organisation", "Une planification précise avec des objectifs, responsabilités et approches spécifiques pour chaque niveau", "Une réduction des coûts uniquement", "Une automatisation complète"],
    correct: 1,
    explanation: "Les niveaux de test permettent une organisation structurée avec des objectifs clairs, des responsabilités définies et des approches adaptées pour chaque phase du développement."
  },
  {
    id: 142, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un contexte Agile, qu'est-ce que signifie 'tester en continu' (continuous testing) ?",
    options: ["Tester 24h/24", "Intégrer les activités de test tout au long du cycle de développement avec automatisation et feedback continus", "Ne jamais arrêter les tests", "Utiliser uniquement des tests automatisés"],
    correct: 1,
    explanation: "Le test continu intègre les activités de test dans tout le pipeline CI/CD, avec automatisation et feedback immédiat à chaque changement de code."
  },
  {
    id: 143, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de charge (load testing) évalue ?",
    options: ["La charge cognitive des testeurs", "Le comportement du système sous des niveaux de charge croissants jusqu'à sa limite de capacité", "Le poids des données de test", "La charge du réseau uniquement"],
    correct: 1,
    explanation: "Le test de charge évalue le comportement du système sous des niveaux de charge croissants, jusqu'à atteindre les seuils de performance définis ou les limites du système."
  },
  {
    id: 144, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre test de stress et test de charge ?",
    options: ["Ils sont identiques", "Test de charge : charge jusqu'à la limite prévue ; Test de stress : charge au-delà des limites pour trouver le point de rupture", "Test de stress est moins sévère", "Test de charge teste les données, test de stress teste les utilisateurs"],
    correct: 1,
    explanation: "Test de charge : teste jusqu'aux niveaux de charge attendus. Test de stress : pousse le système au-delà de ses limites pour trouver le point de rupture et observer la dégradation."
  },
  {
    id: 145, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans quel niveau de test effectue-t-on généralement les tests de performance ?",
    options: ["Test de composant", "Test d'intégration", "Test système ou test d'acceptance", "Test de composant uniquement"],
    correct: 2,
    explanation: "Les tests de performance (charge, stress, endurance) sont généralement effectués au niveau système ou lors des tests d'acceptance opérationnels, sur un système intégré."
  },
  {
    id: 146, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la définition du test d'interface (interface testing) ?",
    options: ["Le test de l'interface graphique uniquement", "Le test des interactions et échanges de données entre les composants ou systèmes via leurs interfaces", "Le test des interfaces de programmation (API) uniquement", "Le test de l'ergonomie"],
    correct: 1,
    explanation: "Le test d'interface vérifie les interactions entre composants ou systèmes via leurs interfaces (API, messages, formats de données, protocoles), souvent réalisé au niveau intégration."
  },
  {
    id: 147, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de compatibilité évalue ?",
    options: ["La compatibilité entre testeurs et développeurs", "La capacité du système à fonctionner correctement dans différents environnements (OS, navigateurs, matériel)", "La compatibilité entre versions de code", "La compatibilité avec les normes de codage"],
    correct: 1,
    explanation: "Le test de compatibilité vérifie que le logiciel fonctionne correctement dans différents environnements : systèmes d'exploitation, navigateurs, versions, configurations matérielles."
  },
  {
    id: 148, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de sécurité évalue ?",
    options: ["La sécurité physique des serveurs", "La résistance du logiciel aux menaces et vulnérabilités (authentification, autorisation, confidentialité, intégrité)", "La sécurité du réseau uniquement", "La sécurité des données de test"],
    correct: 1,
    explanation: "Le test de sécurité vérifie que le logiciel protège contre les accès non autorisés et les attaques : authentification, autorisation, chiffrement, injection, XSS, etc."
  },
  {
    id: 149, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'utilisabilité (usability testing) évalue ?",
    options: ["La vitesse du système", "La facilité avec laquelle les utilisateurs peuvent apprendre et utiliser efficacement le système", "Le nombre de fonctionnalités", "La stabilité du système"],
    correct: 1,
    explanation: "Le test d'utilisabilité évalue la facilité d'utilisation, d'apprentissage, l'efficacité, la satisfaction et l'accessibilité du système pour les utilisateurs cibles."
  },
  {
    id: 150, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de fiabilité (reliability testing) mesure ?",
    options: ["La fiabilité des testeurs", "La capacité du système à fonctionner sans défaillance pendant une période donnée dans des conditions définies", "La fiabilité des outils de test", "La fiabilité de la documentation"],
    correct: 1,
    explanation: "Le test de fiabilité mesure la capacité du système à fonctionner sans défaillance pendant une période spécifiée (MTBF, taux de défaillance, disponibilité)."
  },
  {
    id: 151, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un projet Agile, comment les exigences évoluent-elles par rapport au modèle en cascade ?",
    options: ["Les exigences sont plus stables en Agile", "En Agile, les exigences peuvent évoluer tout au long du projet ; en cascade, elles sont fixées au début", "Les exigences n'existent pas en Agile", "En cascade, les exigences évoluent davantage"],
    correct: 1,
    explanation: "En Agile, les exigences évoluent et se précisent au fil des sprints. En cascade, les exigences sont censées être définies et gelées avant le début du développement."
  },
  {
    id: 152, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que signifie 'tester les exigences' dans le contexte de l'analyse ?",
    options: ["Exécuter des tests sur les documents d'exigences", "Vérifier que les exigences sont testables, non ambiguës, complètes et cohérentes", "Développer des tests pour les exigences futures", "Approuver les exigences formellement"],
    correct: 1,
    explanation: "Tester les exigences signifie les analyser pour s'assurer qu'elles sont testables, claires, non ambiguës, complètes et cohérentes, avant de concevoir des cas de test."
  },
  {
    id: 153, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE différence entre modèle de développement Agile et en V pour les tests ?",
    options: ["Agile ne teste pas", "En V les niveaux de test sont clairement séparés ; en Agile les tests sont distribués dans chaque itération", "Le modèle en V est plus moderne", "Agile ne documente pas les tests"],
    correct: 1,
    explanation: "Dans le modèle en V, les niveaux de test (TC, TI, TS, TA) sont séquentiels. En Agile, chaque sprint peut inclure tous les niveaux de test pour les fonctionnalités développées dans ce sprint."
  },
  {
    id: 154, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le déploiement continu (Continuous Deployment) ajoute à la livraison continue ?",
    options: ["Plus de tests automatisés", "Le déploiement automatique en production sans intervention manuelle, si tous les tests passent", "Plus de documentation", "Une équipe de déploiement dédiée"],
    correct: 1,
    explanation: "Le déploiement continu automatise entièrement le déploiement en production. Si tous les tests de la pipeline CI/CD passent, le code est automatiquement déployé en production."
  },
  {
    id: 155, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le modèle en V, à quel niveau correspond le test système (TS) ?",
    options: ["Au codage détaillé", "À la conception architecturale", "À la spécification système", "Aux exigences client"],
    correct: 2,
    explanation: "Dans le modèle en V, le test système correspond à la spécification système (spécification fonctionnelle et non-fonctionnelle du système complet)."
  },
  {
    id: 156, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de portabilité (portability testing) vérifie ?",
    options: ["La vitesse de portage du code", "La facilité avec laquelle le logiciel peut être transféré d'un environnement à un autre", "La portabilité des données de test", "La compatibilité des formats de fichiers"],
    correct: 1,
    explanation: "Le test de portabilité vérifie la facilité avec laquelle le logiciel peut être adapté, installé et désinstallé dans différents environnements sans modification excessive."
  },
  {
    id: 157, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'endurance (soak testing / endurance testing) évalue ?",
    options: ["La résistance du serveur à la chaleur", "Le comportement du système sous charge normale pendant une longue période pour détecter les fuites mémoire et dégradations", "L'endurance des testeurs", "La résistance aux pannes matérielles"],
    correct: 1,
    explanation: "Le test d'endurance (ou soak test) exécute le système sous charge normale pendant une longue période pour détecter des problèmes qui apparaissent progressivement : fuites mémoire, dégradation des performances."
  },
  {
    id: 158, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que l'intégration 'big bang' signifie ?",
    options: ["Une intégration très rapide", "Tous les composants sont intégrés simultanément en une seule fois", "Une intégration progressive de haut en bas", "Une intégration avec explosion de cas de test"],
    correct: 1,
    explanation: "L'intégration big bang intègre tous les composants simultanément en une seule fois, ce qui rend la localisation des défauts difficile mais évite la création de stubs/drivers."
  },
  {
    id: 159, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE raison d'effectuer des tests unitaires (de composant) avant les tests d'intégration ?",
    options: ["C'est une exigence légale", "Détecter et corriger les défauts dans les composants individuels avant de les combiner, réduisant les défauts d'intégration", "Les tests unitaires sont moins coûteux", "Les testeurs préfèrent les tests unitaires"],
    correct: 1,
    explanation: "Corriger les défauts dans les composants individuels avant l'intégration est plus facile et moins coûteux. Des composants de qualité facilitent les tests d'intégration."
  },
  {
    id: 160, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le contexte DevOps, qu'est-ce que l'automatisation des tests de régression permet ?",
    options: ["Éliminer tous les défauts", "Vérifier rapidement et fréquemment que les nouvelles livraisons n'ont pas introduit de régressions", "Réduire le nombre de testeurs à zéro", "Remplacer les tests fonctionnels"],
    correct: 1,
    explanation: "L'automatisation des tests de régression dans le pipeline CI/CD permet de vérifier rapidement et fréquemment l'intégrité du système à chaque changement de code."
  },
  {
    id: 161, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de mutation (mutation testing) ?",
    options: ["Tester des fonctionnalités qui changent fréquemment", "Évaluer la qualité des tests en introduisant de petites fautes (mutations) dans le code et vérifiant si les tests les détectent", "Tester les mutations génétiques d'algorithmes", "Tester les changements entre versions"],
    correct: 1,
    explanation: "Le test de mutation évalue l'efficacité des tests en modifiant légèrement le code (mutations) et en vérifiant si les tests existants détectent ces modifications intentionnelles."
  },
  {
    id: 162, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la définition d'un mock object dans les tests unitaires ?",
    options: ["Un faux rapport de test", "Un objet simulant le comportement d'un objet réel de manière contrôlée, utilisé pour isoler le composant testé", "Un cas de test inutile", "Un doublon de test"],
    correct: 1,
    explanation: "Un mock object est un objet simulé qui remplace un objet réel (dépendance) de manière contrôlée, permettant de tester un composant en isolation avec des comportements prédéfinis."
  },
  {
    id: 163, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la différence entre un mock et un stub ?",
    options: ["Pas de différence", "Un stub fournit des réponses prédéfinies ; un mock vérifie également que certaines interactions ont eu lieu (appels de méthodes)", "Un mock est plus simple qu'un stub", "Un stub est utilisé en production"],
    correct: 1,
    explanation: "Stub : objet simulé qui retourne des réponses fixes sans vérifier les interactions. Mock : objet simulé qui permet aussi de vérifier les interactions (méthodes appelées, paramètres)."
  },
  {
    id: 164, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un contexte Agile, comment le rôle du testeur évolue-t-il ?",
    options: ["Le testeur disparaît en Agile", "Le testeur devient un membre polyvalent de l'équipe, collaborant étroitement avec les développeurs tout au long du sprint", "Le testeur travaille uniquement à la fin du sprint", "Le testeur devient chef de projet"],
    correct: 1,
    explanation: "En Agile, le testeur est un membre intégré de l'équipe qui participe à la planification, collabore avec les développeurs, automatise des tests et contribue à la Definition of Done."
  },
  {
    id: 165, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de sanité (sanity testing) ?",
    options: ["Un test psychologique des testeurs", "Un test rapide et superficiel pour vérifier qu'une correction spécifique ou un changement fonctionne", "Un test exhaustif de toutes les fonctionnalités", "Un test de performance rapide"],
    correct: 1,
    explanation: "Le test de sanité est un test rapide et non documenté pour vérifier qu'une correction ou un nouveau build mérite d'être testé plus en profondeur. Sous-ensemble du test de smoke."
  },
  {
    id: 166, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans un projet de développement, quelle est la différence entre la stratégie de test et l'approche de test ?",
    options: ["Ils sont identiques", "Stratégie : directive générale à l'échelle organisation ; Approche : implémentation de la stratégie pour un projet spécifique", "Stratégie est plus détaillée qu'approche", "Approche est décidée par le management uniquement"],
    correct: 1,
    explanation: "La stratégie de test est une directive générale au niveau organisation. L'approche de test est son implémentation concrète adaptée aux spécificités d'un projet particulier."
  },
  {
    id: 167, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test de scalabilité (scalability testing) évalue ?",
    options: ["La taille du code", "La capacité du système à s'adapter à des charges croissantes de manière performante", "La scalabilité de l'équipe de test", "La taille de l'équipe de développement"],
    correct: 1,
    explanation: "Le test de scalabilité évalue comment le système se comporte lorsque la charge (utilisateurs, données, transactions) augmente, pour s'assurer qu'il peut grandir de manière contrôlée."
  },
  {
    id: 168, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'accessibilité évalue ?",
    options: ["L'accès physique aux serveurs", "La capacité du logiciel à être utilisé par des personnes ayant des handicaps", "La sécurité des accès utilisateurs", "La performance d'accès aux données"],
    correct: 1,
    explanation: "Le test d'accessibilité vérifie que le logiciel peut être utilisé par des personnes avec des handicaps (visuels, auditifs, moteurs), conformément aux normes WCAG."
  },
  {
    id: 169, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la définition du test de résilience (resilience testing) ?",
    options: ["La résistance de l'équipe de test", "L'évaluation de la capacité du système à se rétablir après une défaillance ou condition défavorable", "La résistance du code aux changements", "La résistance du système aux tests"],
    correct: 1,
    explanation: "Le test de résilience évalue comment le système se rétablit après des pannes, des conditions défavorables ou des perturbations : temps de récupération, intégrité des données."
  },
  {
    id: 170, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'installation (installation testing) vérifie ?",
    options: ["La vitesse d'installation", "Que le processus d'installation/désinstallation/mise à jour du logiciel fonctionne correctement", "La taille du package d'installation", "La compatibilité des licences"],
    correct: 1,
    explanation: "Le test d'installation vérifie que le logiciel peut être correctement installé, configuré, désinstallé et mis à jour dans les environnements cibles."
  },
  {
    id: 171, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la PRINCIPALE caractéristique du développement itératif ?",
    options: ["Une seule itération par projet", "Le développement se fait en cycles répétés où chaque cycle produit un incrément fonctionnel amélioré", "Pas de documentation", "Tests uniquement en fin d'itération"],
    correct: 1,
    explanation: "Le développement itératif produit des incréments fonctionnels successifs à travers des cycles répétés, chaque cycle raffinant et améliorant le produit précédent."
  },
  {
    id: 172, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans quelle situation le modèle en cascade est-il encore adapté ?",
    options: ["Pour tous les projets modernes", "Pour des projets à exigences stables, bien définies et peu susceptibles de changer", "Pour des projets Agile", "Pour des projets avec des délais très courts"],
    correct: 1,
    explanation: "Le modèle en cascade convient aux projets à exigences stables et bien définies, sans ambiguïté, peu susceptibles de changer, avec des contraintes contractuelles strictes."
  },
  {
    id: 173, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Qu'est-ce que le test d'intégration de système (SIT) vérifie ?",
    options: ["L'intégration de composants d'un seul système", "L'intégration et les interactions entre plusieurs systèmes, sous-systèmes ou packages", "Le test de tous les composants simultanément", "Le test de l'interface utilisateur"],
    correct: 1,
    explanation: "Le test d'intégration de système (SIT) vérifie les interactions entre plusieurs systèmes distincts, sous-systèmes ou packages logiciels tiers, en se concentrant sur les interfaces entre systèmes."
  },
  {
    id: 174, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Dans le contexte de CI/CD, qu'est-ce qu'un pipeline de test ?",
    options: ["Un tuyau de données de test", "Une séquence automatisée d'étapes de test (unitaires, intégration, système) déclenchées par un commit", "Un outil de gestion des tests", "Un rapport automatique de test"],
    correct: 1,
    explanation: "Un pipeline de test est une séquence automatisée d'étapes (build, tests unitaires, intégration, système) déclenchée automatiquement à chaque commit, fournissant un feedback rapide."
  },
  {
    id: 175, chapter: 2, chapterName: "Tests et cycle de vie du logiciel",
    question: "Quelle est la définition du 'shift-right' testing ?",
    options: ["Déplacer tous les tests après le déploiement", "Effectuer certains tests en production ou post-déploiement pour collecter des données réelles", "Annuler les tests de gauche", "Réduire les tests en début de cycle"],
    correct: 1,
    explanation: "Le shift-right consiste à effectuer certains types de tests après le déploiement en production : tests A/B, monitoring, tests de chaos, canary releases, pour collecter des données réelles."
  },

  // ─── CH3 : TESTS STATIQUES ───
  {id:176,chapter:3,chapterName:"Tests statiques",question:"Quelle est la principale différence entre tests statiques et dynamiques ?",options:["Les tests statiques exécutent le code","Les tests statiques examinent les artéfacts sans exécuter le code","Les tests statiques sont automatisés","Les tests statiques testent les performances"],correct:1,explanation:"Tests statiques : examen des artéfacts sans exécution. Tests dynamiques : exécution du code pour observer son comportement."},
  {id:177,chapter:3,chapterName:"Tests statiques",question:"Quelle est la revue la plus formelle selon l'ISTQB ?",options:["Revue informelle","Walkthrough","Revue technique","Inspection"],correct:3,explanation:"L'inspection est la revue la plus formelle : processus défini, rôles précis, critères d'entrée/sortie, réunion de démarrage, rapport formalisé et métriques."},
  {id:178,chapter:3,chapterName:"Tests statiques",question:"Quel est le rôle du modérateur dans une revue ?",options:["Écrire le document sous revue","Assurer le bon déroulement et faciliter la réunion","Trouver le maximum de défauts","Approuver les corrections"],correct:1,explanation:"Le modérateur/facilitateur planifie et coordonne la revue, anime la réunion et s'assure que le processus est correctement suivi."},
  {id:179,chapter:3,chapterName:"Tests statiques",question:"Quel est le rôle du scribe dans une revue ?",options:["Prendre des notes et enregistrer les défauts","Diriger la revue","Écrire le document","Approuver les défauts"],correct:0,explanation:"Le scribe documente les défauts, questions et décisions identifiées pendant la réunion de revue."},
  {id:180,chapter:3,chapterName:"Tests statiques",question:"Quelles sont les 5 activités du processus de revue selon l'ISTQB ?",options:["Planifier, Démarrer, Revue individuelle, Communication/Analyse, Correction/Rapports","Préparer, Exécuter, Analyser, Corriger, Fermer","Ouvrir, Tester, Documenter, Corriger, Fermer","Planifier, Tester, Analyser, Rapporter, Fermer"],correct:0,explanation:"Les 5 activités : 1) Planification, 2) Lancement (kickoff), 3) Revue individuelle, 4) Communication et analyse, 5) Correction et rapport."},
  {id:181,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que l'analyse statique du code ?",options:["Un test sans données d'entrée","L'examen automatisé du code source sans l'exécuter pour détecter des défauts structurels","Un test de performance","Une revue manuelle du code"],correct:1,explanation:"L'analyse statique examine le code source sans l'exécuter pour détecter : violations de règles, complexité élevée, code mort, dépendances cycliques."},
  {id:182,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la complexité cyclomatique mesure ?",options:["La complexité de l'interface","Le nombre de chemins indépendants dans le code (nombre de décisions + 1)","La taille du code","La complexité des données"],correct:1,explanation:"La complexité cyclomatique (McCabe) = décisions + 1. Valeur recommandée ≤ 10. Au-delà le code est difficile à tester et maintenir."},
  {id:183,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre walkthrough et inspection ?",options:["Pas de différence","Walkthrough : dirigé par l'auteur, informel ; Inspection : processus très formel avec rôles définis et métriques","Walkthrough est plus formel","Inspection ne documente rien"],correct:1,explanation:"Walkthrough : l'auteur guide les réviseurs, moins formel. Inspection : le processus le plus formel avec modérateur, critères d'entrée/sortie et métriques."},
  {id:184,chapter:3,chapterName:"Tests statiques",question:"Quel type de défaut l'analyse statique détecte-t-elle efficacement ?",options:["Défauts de performance","Code mort, variables non initialisées, dépendances cycliques","Défauts d'interface","Défauts de charge"],correct:1,explanation:"L'analyse statique détecte efficacement : code mort, variables non initialisées, dépendances cycliques, complexité élevée, violations de style de codage."},
  {id:185,chapter:3,chapterName:"Tests statiques",question:"Quels artéfacts peuvent faire l'objet de revues statiques ?",options:["Uniquement le code source","Exigences, spécifications, plans, code, cas de test, contrats","Uniquement la documentation","Uniquement les exigences"],correct:1,explanation:"Tout artéfact peut être revu : exigences, spécifications, designs, code, plans de test, cas de test, procédures, contrats."},
  {id:186,chapter:3,chapterName:"Tests statiques",question:"Quelle est la première étape du processus de revue ?",options:["Réunion de revue","Revue individuelle","Planification","Correction"],correct:2,explanation:"La planification est la première étape : définir le périmètre, objectifs, critères d'entrée/sortie, rôles, calendrier et distribution des artéfacts."},
  {id:187,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la réunion de démarrage (kickoff) d'une revue contient ?",options:["La première réunion du projet","Explication des objectifs, distribution des artéfacts et clarification des rôles","La réunion de correction","La réunion de clôture"],correct:1,explanation:"Le kickoff lance la revue en expliquant les objectifs, l'artéfact à revoir, le contexte et les rôles à chaque réviseur."},
  {id:188,chapter:3,chapterName:"Tests statiques",question:"Comment les tests statiques complètent-ils les tests dynamiques ?",options:["Ils se substituent aux dynamiques","Ils détectent des types de défauts différents que les dynamiques ne trouvent pas","Ils sont moins efficaces","Ils doublent les efforts"],correct:1,explanation:"Statiques et dynamiques sont complémentaires : les statiques détectent des défauts dans les artéfacts non-exécutables ou difficiles à tester dynamiquement."},
  {id:189,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'un facteur clé de succès d'une revue ?",options:["Une grande équipe","Objectif clair, participants préparés, modérateur compétent, durée limitée","La présence du management","Un rapport très détaillé"],correct:1,explanation:"Facteurs clés : objectifs clairs, critères d'entrée définis, réviseurs préparés, bonne facilitation, durée raisonnable (max 2h), culture constructive."},
  {id:190,chapter:3,chapterName:"Tests statiques",question:"Quel outil est typiquement utilisé pour l'analyse statique du code ?",options:["JMeter","SonarQube","Selenium","JIRA"],correct:1,explanation:"SonarQube analyse le code source pour détecter violations, vulnérabilités et métriques de qualité pour Java, Python, JavaScript et autres langages."},
  {id:191,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue informelle se distingue des autres types ?",options:["Elle est plus chère","Elle n'a pas de processus documenté ni de résultats formels obligatoires","Elle ne peut détecter aucun défaut","Elle est uniquement pour les experts"],correct:1,explanation:"La revue informelle n'a pas de processus formel défini ni d'enregistrement obligatoire. Exemple : un collègue qui relit votre travail et donne un avis oral."},
  {id:192,chapter:3,chapterName:"Tests statiques",question:"Quelle est la densité de défauts dans le contexte des revues ?",options:["La gravité moyenne","Le nombre de défauts par unité d'artéfact revu (pages, KLOC)","Le nombre total","La vitesse de correction"],correct:1,explanation:"La densité de défauts = défauts trouvés / unité (page, KLOC), permettant de comparer l'efficacité des revues et la qualité des artéfacts entre projets."},
  {id:193,chapter:3,chapterName:"Tests statiques",question:"Quel est le principal avantage de détecter des défauts par revue plutôt que par test dynamique ?",options:["La revue est plus rapide","Les défauts trouvés tôt coûtent moins cher à corriger","Les revues nécessitent moins de ressources","Les revues trouvent plus de défauts"],correct:1,explanation:"Les défauts détectés tôt (par revue) coûtent beaucoup moins cher à corriger que ceux trouvés lors des tests dynamiques ou en production."},
  {id:194,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue technique (technical review) évalue ?",options:["L'interface uniquement","La conformité de l'artéfact aux spécifications techniques, par des pairs techniques","La performance","Les coûts"],correct:1,explanation:"La revue technique est conduite par des pairs techniques pour évaluer un artéfact (architecture, design, code) par rapport aux spécifications et bonnes pratiques."},
  {id:195,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que le linting de code représente ?",options:["Un nettoyage du code","Une analyse statique automatique qui vérifie le style et les erreurs communes","Un formatage du code","Un test de compilation"],correct:1,explanation:"Le linting est une analyse statique légère qui vérifie automatiquement les violations de style, les erreurs simples et les mauvaises pratiques dans le code source."},
  {id:196,chapter:3,chapterName:"Tests statiques",question:"Dans quel cas une revue informelle peut-elle être préférée à une inspection formelle ?",options:["Pour les artéfacts critiques","Pour des artéfacts de faible risque ou quand le temps est limité","Pour le code de sécurité","Pour les exigences réglementaires"],correct:1,explanation:"Une revue informelle est adaptée quand le risque est faible, le temps limité, ou quand l'objectif est le partage de connaissance plutôt qu'une vérification formelle."},
  {id:197,chapter:3,chapterName:"Tests statiques",question:"Quels sont les rôles dans une revue formelle selon l'ISTQB ?",options:["Manager, Développeur, Testeur, Client","Manager/Responsable, Facilitateur/Modérateur, Auteur, Réviseurs, Scribe","Testeur senior, Testeur junior, Chef de projet","Chef de projet, Architecte, Développeur"],correct:1,explanation:"Les rôles dans une revue formelle : Manager/Responsable (décide de faire la revue), Facilitateur (anime), Auteur (crée l'artéfact), Réviseurs (examinent), Scribe (documente)."},
  {id:198,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la phase 'Communication et analyse' produit comme résultat principal ?",options:["La liste des corrections","La liste des défauts, questions et décisions issues des discussions des réviseurs","Le rapport final","Le planning des corrections"],correct:1,explanation:"La phase communication et analyse produit la liste consolidée des défauts trouvés, des questions soulevées et des décisions prises, qui guidera les corrections."},
  {id:199,chapter:3,chapterName:"Tests statiques",question:"Quelle est la limite recommandée pour la complexité cyclomatique ?",options:["5","10","20","50"],correct:1,explanation:"La limite recommandée est généralement 10. Au-delà, le code est difficile à tester, comprendre et maintenir."},
  {id:200,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que l'analyse dynamique détecte que l'analyse statique ne peut pas ?",options:["Code mort","Fuites mémoire et race conditions à l'exécution","Violations de style","Complexité cyclomatique"],correct:1,explanation:"L'analyse dynamique (Valgrind, profilers) détecte des problèmes qui ne se manifestent qu'à l'exécution : fuites mémoire, race conditions, performances réelles."},

  // ─── CH4 : TECHNIQUES DE TEST ───
  {id:201,chapter:4,chapterName:"Techniques de test",question:"Quelle est la définition d'une partition d'équivalence ?",options:["Un groupe de cas de test","Un sous-ensemble de données pour lequel le composant se comporte de la même façon","Une technique de performance","Un type de condition"],correct:1,explanation:"Une partition d'équivalence est un ensemble de valeurs pour lequel le comportement du système est présumé identique. On n'a besoin de tester qu'une valeur par partition."},
  {id:202,chapter:4,chapterName:"Techniques de test",question:"Quelle est la différence entre partition valide et invalide ?",options:["Pas de différence","Valide : entrées acceptées ; Invalide : entrées rejetées ou hors limites","Valide teste les fonctionnalités ; Invalide teste les erreurs","Valide est plus importante"],correct:1,explanation:"Partitions valides : valeurs que le système doit accepter. Partitions invalides : valeurs que le système doit rejeter ou traiter comme des erreurs."},
  {id:203,chapter:4,chapterName:"Techniques de test",question:"Dans l'AVL à 2 valeurs, que teste-t-on pour la limite 10 ?",options:["10 uniquement","10 et 11","9 et 10","9, 10 et 11"],correct:1,explanation:"AVL 2 valeurs : pour la limite 10, tester 10 (la limite exacte) ET 11 (juste au-delà). Pour la limite basse, ex. 1 : tester 1 et 0."},
  {id:204,chapter:4,chapterName:"Techniques de test",question:"Dans l'AVL à 3 valeurs, que teste-t-on pour la limite 10 ?",options:["10 uniquement","10 et 11","9 et 10","9, 10 et 11"],correct:3,explanation:"AVL 3 valeurs : pour la limite 10, tester 9 (en deçà), 10 (limite exacte) ET 11 (au-delà). Cette méthode est plus exhaustive."},
  {id:205,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce qu'une table de décision ?",options:["Un calendrier","Un tableau montrant toutes les combinaisons de conditions et les actions correspondantes","Une matrice de traçabilité","Un tableau de priorités"],correct:1,explanation:"Une table de décision liste toutes les combinaisons de conditions (entrées/règles) et les actions (sorties) correspondantes. Utile pour logiques métier complexes."},
  {id:206,chapter:4,chapterName:"Techniques de test",question:"Avec 3 conditions binaires dans une table de décision, combien de combinaisons y a-t-il ?",options:["3","6","8","12"],correct:2,explanation:"Avec 3 conditions binaires (Vrai/Faux) : 2³ = 8 combinaisons possibles. Chaque colonne représente une règle."},
  {id:207,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que le test de transition d'état teste ?",options:["Les changements de version","Les comportements selon différents états et les transitions entre eux","Les changements d'exigences","La migration de données"],correct:1,explanation:"Le test de transition d'état teste les comportements d'un système en fonction de ses états possibles et des événements déclenchant des transitions."},
  {id:208,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que la couverture des instructions (statement coverage) ?",options:["Exécuter tous les modules","Exécuter chaque instruction du code au moins une fois","Couvrir toutes les exigences","Exécuter tous les cas de test"],correct:1,explanation:"La couverture des instructions mesure le pourcentage d'instructions du code exécutées par les tests. Objectif typique : 100%."},
  {id:209,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que la couverture des décisions (branch coverage) ?",options:["Exécuter toutes les décisions","Exécuter chaque résultat possible de chaque décision (vrai et faux) au moins une fois","Couvrir tous les chemins","Tester toutes les conditions"],correct:1,explanation:"La couverture des décisions exige que chaque issue possible de chaque décision (IF/ELSE, boucles) soit exécutée au moins une fois (true ET false)."},
  {id:210,chapter:4,chapterName:"Techniques de test",question:"Laquelle est plus forte : couverture des instructions ou des décisions ?",options:["Instructions","Décisions","Elles sont équivalentes","Cela dépend"],correct:1,explanation:"La couverture des décisions est plus forte : 100% décisions implique 100% instructions, mais pas l'inverse."},
  {id:211,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que l'estimation d'erreur (error guessing) ?",options:["Estimer le nombre d'erreurs","Une technique basée sur l'expérience pour anticiper les erreurs probables","Calculer la probabilité d'erreur","Deviner les erreurs de l'utilisateur"],correct:1,explanation:"L'estimation d'erreur utilise l'expérience du testeur pour identifier les erreurs typiques et les zones fragiles, et concevoir des tests ciblés."},
  {id:212,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que le test exploratoire ?",options:["Un test sans préparation","Test simultané d'apprentissage, conception et exécution guidé par l'expérience","Un test des exigences","Un test d'interface uniquement"],correct:1,explanation:"Le test exploratoire combine l'apprentissage, la conception et l'exécution des tests en simultané, guidé par la curiosité et l'expérience du testeur."},
  {id:213,chapter:4,chapterName:"Techniques de test",question:"Laquelle est une technique boîte-blanche ?",options:["Partitions d'équivalence","Tables de décision","Couverture des décisions","Test exploratoire"],correct:2,explanation:"La couverture des décisions est boîte-blanche : elle nécessite la connaissance de la structure interne du code pour identifier et couvrir toutes les branches."},
  {id:214,chapter:4,chapterName:"Techniques de test",question:"Laquelle est une technique boîte-noire ?",options:["Couverture des instructions","Couverture des décisions","Analyse des valeurs limites","Test de mutation"],correct:2,explanation:"L'analyse des valeurs limites est boîte-noire : on dérive les cas de test des spécifications sans connaissance de l'implémentation interne."},
  {id:215,chapter:4,chapterName:"Techniques de test",question:"Pour un champ acceptant 1-10 en AVL 2 valeurs, quels cas de test créer ?",options:["1 et 10","0, 1, 10, 11","1, 5, 10","0, 5, 11"],correct:1,explanation:"AVL 2 valeurs pour plage 1-10 : tester 0 (sous limite basse), 1 (limite basse), 10 (limite haute), 11 (au-dessus limite haute) = 4 cas de test."},
  {id:216,chapter:4,chapterName:"Techniques de test",question:"Quelle technique est préférable pour des règles métier complexes avec plusieurs conditions ?",options:["Partitions d'équivalence","Tables de décision","Couverture des instructions","Test exploratoire"],correct:1,explanation:"Les tables de décision sont idéales pour les règles métier complexes avec plusieurs conditions interdépendantes."},
  {id:217,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce qu'une 'transition invalide' dans le test de transition d'état ?",options:["Une transition qui ne fonctionne pas","Une transition non autorisée que le système doit rejeter","Une transition non testée","Une transition vers un état invalide"],correct:1,explanation:"Une transition invalide est une tentative de passer d'un état à un autre non autorisé. Tester que le système la rejette vérifie la robustesse du système."},
  {id:218,chapter:4,chapterName:"Techniques de test",question:"Quelle est la différence entre les 3 catégories de techniques de test ?",options:["Boîte noire/blanche/grise","Boîte-noire (spécifications), Boîte-blanche (structure), Basées expérience","Manuelle/Automatique/Hybride","Fonctionnelle/Non-fonctionnelle/Structurelle"],correct:1,explanation:"3 catégories : Boîte-noire (derivée des spécifications), Boîte-blanche (derivée de la structure interne du code), Basées sur l'expérience (estimation, exploratoire, checklists)."},
  {id:219,chapter:4,chapterName:"Techniques de test",question:"Dans une table de décision, que signifie '-' pour une condition ?",options:["La condition n'existe pas","La valeur n'importe pas pour cette règle (don't care)","La condition est fausse","La condition est vraie"],correct:1,explanation:"'-' (don't care) signifie que la valeur de cette condition n'influence pas l'action de cette règle spécifique."},
  {id:220,chapter:4,chapterName:"Techniques de test",question:"Pour un champ acceptant 1-100, combien de partitions d'équivalence y a-t-il ?",options:["1","2","3","4"],correct:2,explanation:"3 partitions : valeurs < 1 (invalide), valeurs 1-100 (valide), valeurs > 100 (invalide). Tester une valeur représentative de chaque partition."},
  {id:221,chapter:4,chapterName:"Techniques de test",question:"Quelle technique est préférée pour les systèmes avec des états et événements bien définis ?",options:["Partitions d'équivalence","Analyse valeurs limites","Test de transition d'état","Tables de décision"],correct:2,explanation:"Le test de transition d'état est naturellement adapté aux systèmes modélisables par des machines à états : systèmes embarqués, protocoles, workflows."},
  {id:222,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que le MC/DC exige ?",options:["Couvrir toutes les décisions","Que chaque condition influence indépendamment le résultat de la décision","Couvrir toutes les branches","Tester chaque module séparément"],correct:1,explanation:"MC/DC (Modified Condition/Decision Coverage) exige que chaque condition influence indépendamment le résultat. Requis pour logiciels critiques (aviation DO-178C)."},
  {id:223,chapter:4,chapterName:"Techniques de test",question:"Quelle technique est la plus adaptée pour tester un système de contrôle de feux tricolores ?",options:["Partitions d'équivalence","Tables de décision","Test de transition d'état","Couverture des instructions"],correct:2,explanation:"Un feu tricolore a des états distincts (rouge, orange, vert) avec des transitions définies. Le test de transition d'état est idéal pour ce type de système."},
  {id:224,chapter:4,chapterName:"Techniques de test",question:"Quelle technique de test basée sur l'expérience utilise des 'tours d'attaque' ?",options:["Estimation d'erreur","Test exploratoire avec chartes d'attaque","Tables de décision","Partitions d'équivalence"],correct:1,explanation:"Les tours d'attaque (attack charters) sont des chartes exploratoires focalisées sur des types de vulnérabilités ou d'erreurs spécifiques."},
  {id:225,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce qu'une charte de test exploratoire ?",options:["Un document formel très détaillé","Un document court définissant l'objectif et l'approche d'une session sans dicter les étapes","Le plan de test complet","La liste des défauts trouvés"],correct:1,explanation:"Une charte définit l'objectif (ce qu'on cherche), le périmètre (ce qu'on explore) sans prescrire des étapes précises — laissant la liberté au testeur."},
  {id:226,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que la couverture des partitions d'équivalence mesure ?",options:["Le nombre de partitions existantes","Le pourcentage de partitions couvertes par au moins un cas de test","La qualité des partitions","La taille des partitions"],correct:1,explanation:"Couverture des partitions = (partitions testées / total partitions) × 100. 100% = au moins une valeur de chaque partition a été testée."},
  {id:227,chapter:4,chapterName:"Techniques de test",question:"Quelle est la différence entre technique de test et approche de test ?",options:["Ils sont identiques","Technique : méthode spécifique pour concevoir des cas de test ; Approche : implémentation globale de la stratégie pour un projet","Approche est plus détaillée","Technique est décidée par le management"],correct:1,explanation:"Technique = méthode précise pour concevoir des cas de test (EP, AVL...). Approche = comment ces techniques s'intègrent dans la stratégie globale du projet."},
  {id:228,chapter:4,chapterName:"Techniques de test",question:"Quelle est la différence entre les tests fonctionnels et structurels ?",options:["Pas de différence","Fonctionnels (boîte-noire) basés sur spécifications ; Structurels (boîte-blanche) basés sur structure interne du code","Fonctionnels sont manuels","Structurels testent les performances"],correct:1,explanation:"Tests fonctionnels (boîte-noire) derivent les cas des spécifications. Tests structurels (boîte-blanche) les derivent de la structure interne du code."},
  {id:229,chapter:4,chapterName:"Techniques de test",question:"Quelle technique est la plus adaptée pour tester un formulaire avec un champ 'âge' acceptant 0-120 ?",options:["Tables de décision","Transition d'état","Partitions d'équivalence + Analyse valeurs limites","Test exploratoire seul"],correct:2,explanation:"Pour un champ numérique avec plage définie : EP (invalide<0, valide 0-120, invalide>120) + AVL (tester 0, 1, 119, 120, -1, 121) sont idéales."},
  {id:230,chapter:4,chapterName:"Techniques de test",question:"Quelle technique est la plus adaptée pour tester un moteur de remises avec plusieurs critères d'éligibilité ?",options:["Analyse valeurs limites","Tables de décision","Couverture des chemins","Test exploratoire"],correct:1,explanation:"Un moteur de remises avec plusieurs critères interdépendants se prête naturellement aux tables de décision pour couvrir toutes les combinaisons."},
  {id:231,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que le test basé sur des checklists ?",options:["Suivre une liste d'instructions précises","Un test où le testeur évalue sur la base d'une liste d'éléments à vérifier","Une liste de tous les cas de test","Une liste des défauts connus"],correct:1,explanation:"Le test basé sur des checklists guide le testeur avec une liste d'éléments à vérifier, permettant une couverture systématique tout en laissant de la liberté d'exploration."},
  {id:232,chapter:4,chapterName:"Techniques de test",question:"Pourquoi teste-t-on les valeurs à la frontière plutôt qu'uniquement au milieu de la partition ?",options:["Par convention","Les défauts se concentrent aux frontières où les conditions de test changent (erreur de ± 1)","C'est plus rapide","Les limites sont plus faciles à identifier"],correct:1,explanation:"Les défauts sont fréquents aux frontières car la logique de comparaison (>, >=, <, <=) est susceptible d'erreurs de ± 1 à ces endroits."},
  {id:233,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce qu'un cas de test négatif ?",options:["Un cas de test qui échoue","Un cas de test utilisant des données invalides pour vérifier que le système gère les erreurs correctement","Un cas de test sans résultat attendu","Un cas de test dupliqué"],correct:1,explanation:"Un cas de test négatif utilise des données invalides ou hors limites pour vérifier que le système rejette correctement les entrées non valides."},
  {id:234,chapter:4,chapterName:"Techniques de test",question:"Qu'est-ce que la couverture des conditions (condition coverage) mesure ?",options:["Le pourcentage de conditions testées","Si chaque condition atomique a pris les valeurs vraie et fausse","Le nombre total de conditions","La couverture des branches"],correct:1,explanation:"La couverture des conditions mesure si chaque condition atomique a été évaluée comme vraie ET comme fausse au moins une fois."},

  // ─── CH5 : GESTION DES TESTS ───
  {id:235,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un plan de test doit inclure ?",options:["Uniquement les cas de test","Objectifs, périmètre, approche, ressources, calendrier, risques, critères d'entrée/sortie","Uniquement le calendrier","Uniquement les ressources"],correct:1,explanation:"Le plan de test inclut : objectifs, périmètre, approche, ressources requises, calendrier, risques, critères d'entrée/sortie et communication."},
  {id:236,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la stratégie de test 'analytique' ?",options:["Basée sur l'intuition","Basée sur une analyse formelle des risques ou exigences pour prioriser les tests","Basée sur l'expérience","Basée sur les normes"],correct:1,explanation:"La stratégie analytique utilise une analyse formelle (risques, exigences) pour prioriser les tests selon le niveau de risque."},
  {id:237,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la formule du niveau de risque ?",options:["Probabilité + Impact","Probabilité × Impact","Impact / Probabilité","Probabilité - Impact"],correct:1,explanation:"Niveau de risque = Probabilité × Impact. Ce produit détermine la priorité des tests dans une approche basée sur les risques."},
  {id:238,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre risque produit et risque projet ?",options:["Pas de différence","Risque produit : défaillance potentielle du logiciel ; Risque projet : événements menaçant le succès du projet","Risque produit concerne le hardware","Risque projet ne concerne pas les tests"],correct:1,explanation:"Risque produit : risque que le logiciel ne satisfasse pas les besoins. Risque projet : risque menaçant le planning, budget, ressources."},
  {id:239,chapter:5,chapterName:"Gestion des tests",question:"Dans les tests basés sur les risques, les tests de haut risque sont exécutés :",options:["En dernier","En premier pour détecter rapidement les problèmes critiques","Au milieu du cycle","Dans un ordre aléatoire"],correct:1,explanation:"Dans les tests basés sur les risques, les tests ciblant les risques élevés sont prioritaires et exécutés en premier."},
  {id:240,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la densité des défauts mesure ?",options:["La gravité moyenne","Le nombre de défauts par unité de taille (KLOC, point de fonction)","Le nombre total de défauts","La vitesse de correction"],correct:1,explanation:"La densité des défauts = nombre de défauts / taille du logiciel. Elle permet de comparer la qualité entre modules ou projets."},
  {id:241,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le pilotage des tests (test monitoring) consiste à faire ?",options:["Surveiller les testeurs","Collecter et analyser en continu les informations sur l'avancement pour comparer au plan","Surveiller l'environnement","Monitorer les performances"],correct:1,explanation:"Le pilotage collecte en continu les données sur l'avancement (cas exécutés, défauts, couverture) pour les comparer au plan et identifier les écarts."},
  {id:242,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la sévérité 'bloquant' d'un défaut signifie ?",options:["Un défaut facile à contourner","Un défaut qui empêche complètement les tests de continuer ou qui rend le système inutilisable","Un défaut de performance","Un défaut d'interface"],correct:1,explanation:"Un défaut bloquant empêche totalement l'utilisation du système ou la continuation des tests. Il doit être corrigé immédiatement."},
  {id:243,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le tri des défauts (defect triage) ?",options:["L'organisation des défauts par ordre alphabétique","Le processus d'analyse, priorisation et attribution des défauts reportés","La suppression des dupliqués","L'archivage des défauts anciens"],correct:1,explanation:"Le tri (triage) consiste à analyser chaque défaut reporté, évaluer sa sévérité/priorité, l'attribuer à l'équipe appropriée et décider de son traitement."},
  {id:244,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion de configuration dans les tests assure ?",options:["La configuration des outils","L'identification, contrôle et suivi de tous les éléments testés pour assurer l'intégrité","La configuration réseau","La gestion des paramètres"],correct:1,explanation:"La gestion de configuration assure l'identification, versionnage, contrôle des modifications et traçabilité de tous les éléments (code, cas de test, environnement)."},
  {id:245,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre la stratégie de test et l'approche de test ?",options:["Ils sont identiques","Stratégie : approche générale organisation ; Approche : implémentation concrète pour un projet spécifique","Stratégie est plus détaillée","Approche est plus générale"],correct:1,explanation:"Stratégie de test : directive générale et durable de l'organisation. Approche de test : comment la stratégie est concrètement mise en œuvre pour un projet particulier."},
  {id:246,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la finalité du rapport de synthèse de test ?",options:["Remplacer le plan de test","Résumer les activités, métriques, défauts, risques résiduels et recommandations pour les décideurs","Lister tous les cas de test","Documenter l'environnement"],correct:1,explanation:"Le rapport de synthèse résume les activités effectuées, métriques, défauts, risques résiduels et recommandation de livraison."},
  {id:247,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre critères de sortie et definition of done (DoD) en Agile ?",options:["Ils sont identiques","DoD : critères standardisés à l'équipe pour chaque item ; Critères de sortie : conditions de fin pour une phase/niveau de test","DoD est plus formel","Critères de sortie sont en Agile uniquement"],correct:1,explanation:"La DoD est l'ensemble des critères standardisés (incluant tests) que chaque user story doit satisfaire. Les critères de sortie sont définis pour une phase ou niveau de test spécifique."},
  {id:248,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'analyse de Pareto dans les défauts indique ?",options:["Une méthode de performance","Principe 80/20 : 80% des défauts proviennent de 20% des modules","Une technique de revue","Une méthode d'estimation"],correct:1,explanation:"L'analyse de Pareto (80/20) : souvent 80% des défauts se trouvent dans 20% des modules. Cela guide la concentration des efforts de test."},
  {id:249,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre retesting et regression testing ?",options:["Ils sont identiques","Retesting = confirmer la correction d'un défaut spécifique ; Regression testing = vérifier qu'aucune régression n'a été introduite","Retesting est plus complet","Regression testing est plus rapide"],correct:1,explanation:"Retesting (test de confirmation) : vérifier que le défaut spécifique a été corrigé. Regression testing : vérifier qu'aucune régression n'a été introduite dans les autres parties."},
  {id:250,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la responsabilité principale d'un test manager en phase de clôture ?",options:["Exécuter les tests de régression","Finaliser le rapport de synthèse, archiver le testware, analyser les leçons apprises","Corriger les défauts","Planifier le prochain projet"],correct:1,explanation:"En phase de clôture, le test manager finalise le rapport de synthèse, s'assure de l'archivage du testware réutilisable, coordonne l'analyse des leçons apprises."},

  // ─── CH6 : OUTILS DE TEST ───
  {id:251,chapter:6,chapterName:"Outils de test",question:"Quelle est la principale catégorie d'outils pour la gestion des tests ?",options:["Outils de débogage","Outils de gestion des tests pour planifier, suivre et rapporter les activités","Outils de compilation","Outils de déploiement"],correct:1,explanation:"Les outils de gestion des tests (JIRA, TestRail, Zephyr) permettent de gérer les cas de test, l'exécution, les défauts, la couverture et les rapports de test."},
  {id:252,chapter:6,chapterName:"Outils de test",question:"Quelle est la fonction d'un outil d'analyse statique ?",options:["Exécuter les tests automatiquement","Analyser le code source sans l'exécuter pour détecter des défauts et violations","Générer de la documentation","Mesurer les performances"],correct:1,explanation:"Les outils d'analyse statique (SonarQube, Checkstyle, PMD) analysent le code sans l'exécuter pour détecter violations, complexité élevée, bugs potentiels."},
  {id:253,chapter:6,chapterName:"Outils de test",question:"Quelle est la fonction principale d'un outil d'exécution de tests automatisés ?",options:["Écrire des cas de test","Exécuter automatiquement des suites de tests et collecter les résultats","Gérer les défauts","Planifier les tests"],correct:1,explanation:"Les outils d'exécution (Selenium, Robot Framework, Cypress) exécutent automatiquement les tests, comparent les résultats réels aux attendus et génèrent des rapports."},
  {id:254,chapter:6,chapterName:"Outils de test",question:"Quelle est la fonction d'un outil de test de performance ?",options:["Tester les fonctionnalités","Simuler une charge pour mesurer les performances du système","Analyser le code source","Gérer les exigences"],correct:1,explanation:"Les outils de test de performance (JMeter, Gatling, k6) simulent des charges d'utilisateurs pour mesurer les temps de réponse, le débit et la stabilité."},
  {id:255,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de CI/CD apporte aux tests ?",options:["Remplace les testeurs","Automatise le déclenchement des tests à chaque commit et intègre les résultats dans le pipeline","Génère des exigences","Corrige les défauts"],correct:1,explanation:"Les outils CI/CD (Jenkins, GitLab CI, GitHub Actions) déclenchent automatiquement les tests à chaque commit, intègrent les résultats dans le pipeline."},
  {id:256,chapter:6,chapterName:"Outils de test",question:"Quelle est la principale limitation des outils d'automatisation de test ?",options:["Ils sont trop rapides","Coût initial élevé, maintenance coûteuse quand l'UI change, et impossibilité de remplacer le jugement humain","Ils trouvent trop de défauts","Ils sont trop complexes"],correct:1,explanation:"Les limites de l'automatisation : coût et temps d'implémentation initial, maintenance quand l'application change, impossibilité de remplacer le jugement humain."},
  {id:257,chapter:6,chapterName:"Outils de test",question:"Quelle est la première étape pour introduire un nouvel outil de test ?",options:["Acheter l'outil directement","Évaluer les besoins, les options disponibles et effectuer un projet pilote","Former tous les testeurs","Automatiser tous les tests existants"],correct:1,explanation:"Introduire un outil : 1) Évaluer les besoins et options, 2) Faire un projet pilote sur périmètre limité, 3) Évaluer les résultats, 4) Déployer progressivement."},
  {id:258,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que l'enregistrement/rejeu (record and playback) dans les outils d'automatisation ?",options:["Enregistrer des réunions","Capturer les actions manuelles et les rejouer automatiquement","Enregistrer des défauts","Rejouer des scénarios de performance"],correct:1,explanation:"Record and playback capture les actions manuelles (clics, saisies) et génère des scripts automatiquement. Simple mais fragile : les scripts cassent facilement quand l'UI change."},
  {id:259,chapter:6,chapterName:"Outils de test",question:"Quelle est la principale raison pour laquelle les outils d'automatisation nécessitent de la maintenance ?",options:["Ils sont bugués","Chaque changement d'interface ou de comportement du système peut casser les scripts existants","Ils sont trop complexes","Les licences expirent"],correct:1,explanation:"Les scripts d'automatisation dépendent de l'interface et du comportement. Chaque changement (UI, flux, données) peut casser les scripts, nécessitant une mise à jour."},
  {id:260,chapter:6,chapterName:"Outils de test",question:"Selon l'ISTQB, quand introduire un outil de test ne serait PAS justifié ?",options:["Quand on a des tests répétitifs","Quand l'effort de maintenance dépasse le gain, ou quand l'outil n'est utilisé que rarement","Quand on a beaucoup de cas de test","Quand l'équipe est grande"],correct:1,explanation:"Un outil n'est pas justifié si : effort de maintenance > gain, utilisation trop rare, ou si l'outil ne s'intègre pas bien dans les processus existants."},
  {id:261,chapter:6,chapterName:"Outils de test",question:"Quelle est une bonne pratique lors du déploiement d'un outil de test ?",options:["Déployer immédiatement sur tous les projets","Former adéquatement l'équipe, intégrer dans les processus existants et évaluer la valeur ajoutée","Automatiser tous les tests existants immédiatement","Remplacer tous les outils existants"],correct:1,explanation:"Bonnes pratiques : formation adéquate, intégration dans les processus existants, support du management, évaluation continue de la valeur ajoutée."},
  {id:262,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de virtualisation de services permet ?",options:["Virtualiser les serveurs","Simuler des services ou composants indisponibles pour permettre les tests sans dépendances réelles","Virtualiser les environnements","Remplacer les bases de données"],correct:1,explanation:"La virtualisation de services (WireMock, Parasoft) simule des dépendances externes permettant de tester un système même quand ses dépendances sont indisponibles."},
  {id:263,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de couverture de code mesure ?",options:["La qualité du code","Quelle proportion du code source a été exécutée lors des tests","La taille du code","La complexité du code"],correct:1,explanation:"Un outil de couverture (JaCoCo, Istanbul, Coverage.py) mesure quelle proportion du code a été exécutée : instructions, branches, chemins, conditions."},
  {id:264,chapter:6,chapterName:"Outils de test",question:"Quelle est la différence entre un outil open-source et commercial pour les tests ?",options:["Pas de différence","Open-source : gratuit, communauté ; Commercial : payant, support garanti avec SLA","Open-source est toujours meilleur","Commercial est toujours meilleur"],correct:1,explanation:"Open-source (Selenium, JMeter) : gratuit, flexibilité, dépend de la communauté. Commercial (UFT, LoadRunner) : coûteux, support garanti, documentation officielle."},
  {id:265,chapter:6,chapterName:"Outils de test",question:"Quelle est la finalité principale de la gestion des tests (test management tools) ?",options:["Automatiser les tests","Améliorer la traçabilité, visibilité et efficacité de la gestion des activités de test","Éliminer les testeurs","Générer automatiquement des cas de test"],correct:1,explanation:"Les outils de gestion améliorent la traçabilité (exigences→tests→défauts), la visibilité (tableaux de bord) et l'efficacité (réutilisation, planification)."},

  // ─── CH1 : FONDAMENTAUX DES TESTS (suite) ───
  {id:266,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre vérification et validation ?",options:["Aucune différence","Vérification : construire le bon produit ; Validation : construire le produit correctement","Vérification : construire le produit correctement ; Validation : construire le bon produit","Vérification est plus importante"],correct:2,explanation:"Vérification : 'construisons-nous le produit correctement ?' (conformité aux spécifications). Validation : 'construisons-nous le bon produit ?' (réponse aux besoins réels de l'utilisateur)."},
  {id:267,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un critère d'entrée (entry criteria) ?",options:["Conditions à satisfaire pour démarrer une activité de test","Conditions pour terminer les tests","La liste des tests à exécuter","Les exigences du projet"],correct:0,explanation:"Les critères d'entrée définissent les conditions préalables nécessaires pour démarrer une activité de test (ex: environnement disponible, testware prêt, build stable)."},
  {id:268,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un critère de sortie (exit criteria) ?",options:["Conditions pour quitter l'équipe","Conditions à satisfaire pour considérer une activité de test terminée","La liste des défauts trouvés","Le rapport final"],correct:1,explanation:"Les critères de sortie définissent quand une activité de test est suffisamment complète (ex: couverture X% atteinte, défauts critiques corrigés, budget épuisé)."},
  {id:269,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la définition d'un résultat de test attendu ?",options:["Ce que le système produit réellement","Ce que le système devrait produire selon la spécification","L'opinion du testeur","Le résultat moyen"],correct:1,explanation:"Le résultat attendu est défini à partir des spécifications AVANT l'exécution du test. Il permet de comparer avec le résultat réel pour détecter les divergences."},
  {id:270,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le principe de 'test exhaustif est impossible' implique ?",options:["On ne peut pas tester","On doit prioriser les tests selon les risques et l'importance","On peut tout tester si on a assez de temps","Les tests automatisés suffisent"],correct:1,explanation:"Tester toutes les combinaisons est impossible. Il faut donc prioriser : identifier les zones à risque, les fonctionnalités critiques, et concentrer les efforts là où ils ont le plus d'impact."},
  {id:271,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le principe 'd'agglomération des défauts' ?",options:["Les défauts se répartissent uniformément","Un petit nombre de modules contient la majorité des défauts","Les défauts augmentent avec le temps","Les défauts sont invisibles"],correct:1,explanation:"Principe de Pareto : environ 20% des modules contiennent 80% des défauts. Les tests doivent se concentrer sur ces zones à forte densité de défauts."},
  {id:272,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le paradoxe du pesticide ?",options:["Les pesticides tuent les bugs","Répéter les mêmes tests finit par ne plus trouver de nouveaux défauts","Les tests automatisés sont toxiques","Les tests manuels sont inutiles"],correct:1,explanation:"Comme les insectes développent une résistance aux pesticides, le logiciel 'résiste' aux mêmes tests répétés. Il faut régulièrement revoir et enrichir les suites de test."},
  {id:273,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la distinction entre une défaillance (failure) et une faute (fault) ?",options:["Aucune différence","Fault = défaut dans le code ; Failure = comportement incorrect observable","Failure = défaut dans le code ; Fault = comportement incorrect","Fault est plus grave"],correct:1,explanation:"Fault/Defect = erreur dans le code. Failure = comportement incorrect observable par un utilisateur. Une fault peut exister sans provoquer de failure (code jamais exécuté)."},
  {id:274,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'une cause première (root cause) ?",options:["Le premier défaut trouvé","La cause fondamentale à l'origine d'un défaut","La personne responsable","Le premier testeur"],correct:1,explanation:"La cause première est la raison fondamentale qui a conduit au défaut : mauvaise compréhension d'exigence, erreur de conception, bug d'environnement. L'analyse de cause première aide à prévenir la récurrence."},
  {id:275,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de confirmation (re-test) ?",options:["Tester un système confirmé","Vérifier qu'un défaut corrigé est effectivement résolu","Confirmer les exigences","Tester à nouveau sans changement"],correct:1,explanation:"Le test de confirmation vérifie qu'un défaut précédemment signalé a été correctement corrigé en ré-exécutant le cas de test qui avait révélé le défaut."},
  {id:276,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre test de confirmation et test de régression ?",options:["Aucune différence","Confirmation : vérifie que le défaut est corrigé ; Régression : vérifie que les corrections n'ont pas introduit de nouveaux défauts","Régression est plus important","Confirmation est automatique"],correct:1,explanation:"Test de confirmation : vérifie la correction d'un défaut spécifique. Test de régression : vérifie que les changements n'ont pas dégradé les fonctionnalités qui fonctionnaient avant."},
  {id:277,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le testware ?",options:["Un logiciel de test commercial","L'ensemble des artefacts produits pour et par les activités de test","Les testeurs de l'équipe","L'environnement de test"],correct:1,explanation:"Le testware englobe tous les artefacts de test : plans de test, cas de test, données de test, scripts, rapports, bouchons, pilotes. Il est produit par et pour les activités de test."},
  {id:278,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la responsabilité principale d'un testeur individuel ?",options:["Développer du code","Concevoir des tests, exécuter des tests, signaler des défauts et collaborer avec l'équipe","Gérer le projet","Approuver les livraisons"],correct:1,explanation:"Un testeur individuel : analyse les exigences, conçoit des cas de test, prépare l'environnement, exécute les tests, signale les défauts et collabore avec les développeurs."},
  {id:279,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que la traçabilité dans les tests ?",options:["Suivre les testeurs","Lier les cas de test aux exigences, défauts et résultats pour suivre la couverture","Tracer les chemins dans le code","Suivre les budgets"],correct:1,explanation:"La traçabilité lie les exigences aux cas de test, les cas de test aux résultats d'exécution, et les défauts aux corrections. Elle permet d'évaluer la couverture et l'impact des changements."},
  {id:280,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle activité de test permet d'estimer les risques de qualité du produit ?",options:["L'exécution des tests","L'analyse des risques et l'identification des risques qualité","La rédaction du rapport","La formation des testeurs"],correct:1,explanation:"L'analyse des risques qualité identifie et évalue les risques potentiels liés au produit. Elle guide la priorisation des tests vers les zones les plus risquées."},
  {id:281,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'une base de test (test basis) ?",options:["La base de données de test","Toute documentation servant à dériver des cas de test","Le premier niveau de test","La base de connaissances des testeurs"],correct:1,explanation:"La base de test est l'ensemble des documents et informations (exigences, spécifications, code, risques) à partir desquels les cas de test sont dérivés."},
  {id:282,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un objet de test (test object) ?",options:["Un objet en POO","Le composant ou système à tester","Un artefact de test","Un élément du rapport"],correct:1,explanation:"L'objet de test est ce qui est soumis aux tests : un composant logiciel, un système, une exigence, un document de conception."},
  {id:283,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un pilote (driver) dans le contexte des tests ?",options:["Un développeur","Un composant de test qui appelle le composant testé","Un outil de débogage","Un gestionnaire de test"],correct:1,explanation:"Un driver (pilote) simule la partie du système qui appelle le composant testé. Il permet de tester un composant en isolation quand la couche appelante n'est pas encore développée."},
  {id:284,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un bouchon (stub) dans le contexte des tests ?",options:["Un défaut bloquant","Un composant factice qui remplace une dépendance du composant testé","Un rapport de test","Un testeur débutant"],correct:1,explanation:"Un stub remplace un composant dont le testé dépend (ex: une base de données, un service externe). Il retourne des réponses prédéfinies pour permettre les tests en isolation."},
  {id:285,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la valeur des tests dans le contexte business ?",options:["Les tests ne génèrent pas de valeur","Réduire les risques, augmenter la confiance, respecter les obligations légales et réduire le coût des défauts","Les tests augmentent les coûts","Les tests ralentissent les livraisons"],correct:1,explanation:"Les tests apportent : réduction des risques de défaillance en production, conformité légale, confiance des parties prenantes, et réduction du coût total (corriger tôt est moins cher)."},
  {id:286,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que l'assurance qualité (AQ) cherche à faire ?",options:["Trouver des défauts","Prévenir les défauts en améliorant les processus","Accélérer le développement","Remplacer les tests"],correct:1,explanation:"L'AQ vise à améliorer les processus pour prévenir les défauts. Elle est proactive. Les tests sont réactifs (trouver les défauts). AQ et tests sont complémentaires."},
  {id:287,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre tests fonctionnels et non-fonctionnels ?",options:["Aucune différence","Fonctionnels : testent ce que fait le système ; Non-fonctionnels : testent comment il le fait","Non-fonctionnels sont moins importants","Fonctionnels sont automatisés"],correct:1,explanation:"Tests fonctionnels : vérifient les fonctionnalités (ce que le système fait). Tests non-fonctionnels : vérifient les attributs de qualité (performance, sécurité, utilisabilité, fiabilité)."},
  {id:288,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test en boîte blanche (white-box) évalue ?",options:["L'interface utilisateur","La structure interne et le code du système","Les performances","L'expérience utilisateur"],correct:1,explanation:"Le test en boîte blanche utilise la connaissance de la structure interne du code pour concevoir des tests qui couvrent des chemins, branches, conditions spécifiques dans le code."},
  {id:289,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test en boîte noire (black-box) évalue ?",options:["Le code source","Le comportement externe du système sans connaissance de sa structure interne","La structure de base de données","Les performances réseau"],correct:1,explanation:"Le test boîte noire vérifie le comportement observable du système basé sur les entrées/sorties, sans regarder le code interne. Les tests sont dérivés des spécifications."},
  {id:290,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test en boîte grise (grey-box) ?",options:["Un test entre blanc et noir","Teste avec une connaissance partielle de la structure interne, combinant boîte noire et blanche","Un test de couleur","Un test spécifique à une technologie"],correct:1,explanation:"La boîte grise combine les deux approches : le testeur a une connaissance partielle du système interne et l'utilise pour concevoir des tests plus ciblés tout en testant par les entrées/sorties."},
  {id:291,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la définition d'un cas de test bien écrit ?",options:["Un test très long et détaillé","Préconditions claires, étapes reproductibles, résultat attendu défini, et lié à une exigence","Un test rapide à exécuter","Un test qui trouve toujours des défauts"],correct:1,explanation:"Un bon cas de test : préconditions claires, étapes précises et reproductibles, résultat attendu explicite, identifiant unique, priorité, et traçabilité vers une exigence."},
  {id:292,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'acceptation utilisateur (UAT) vise à confirmer ?",options:["La qualité du code","Que le système répond aux besoins et attentes des utilisateurs finaux","La performance","La sécurité"],correct:1,explanation:"L'UAT est réalisé par ou avec les utilisateurs finaux pour confirmer que le système satisfait leurs besoins réels et qu'ils peuvent l'utiliser efficacement."},
  {id:293,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la définition d'une condition de test ?",options:["Une condition météorologique","Un aspect du système à tester, dérivé de la base de test","Une condition nécessaire à l'entrée","Une règle de gestion"],correct:1,explanation:"Une condition de test est un aspect, caractéristique ou élément identifié dans la base de test qui peut être vérifié par un ou plusieurs cas de test."},
  {id:294,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test exploratoire ?",options:["Tester sans but précis","Apprentissage, conception et exécution simultanés des tests sans script prédéfini","Tester l'interface graphique","Tester les APIs"],correct:1,explanation:"Le test exploratoire est une approche simultanée d'apprentissage, de conception et d'exécution. Le testeur utilise sa créativité et son expérience pour explorer le système."},
  {id:295,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre test formel et informel ?",options:["Aucune","Formel : suit un processus documenté avec critères définis ; Informel : ad hoc sans plan structuré","Formel est meilleur","Informel est plus rapide"],correct:1,explanation:"Test formel : processus documenté, critères d'entrée/sortie, revues formelles. Test informel (ad hoc, exploratoire) : flexible, moins documenté, basé sur l'expérience du testeur."},
  {id:296,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que la couverture des tests (test coverage) mesure ?",options:["La vitesse des tests","Dans quelle mesure les tests exercent les éléments de la base de test","Le nombre de testeurs","Le budget consommé"],correct:1,explanation:"La couverture mesure le degré auquel les cas de test exercent les éléments couverts : exigences couvertes, lignes de code exécutées, branches testées, etc."},
  {id:297,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un résultat de test (test result) contient ?",options:["Uniquement le statut Réussi/Échoué","Statut d'exécution, résultats réels, comparaison avec attendus, et tout écart constaté","La liste des testeurs","Le code du système"],correct:1,explanation:"Un résultat de test inclut : statut (réussi/échoué/bloqué), résultat réel observé, comparaison avec le résultat attendu, logs, captures d'écran, et anomalies constatées."},
  {id:298,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est l'utilité d'un journal de test (test log) ?",options:["Documenter les bugs","Enregistrer chronologiquement tous les événements survenus pendant l'exécution des tests","Planifier les tests futurs","Évaluer les testeurs"],correct:1,explanation:"Le journal de test (log d'exécution) enregistre chronologiquement : cas exécutés, résultats, timestamps, environnement, incidents. Il sert de preuve et permet l'analyse post-test."},
  {id:299,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'acceptation opérationnel (OAT) vérifie ?",options:["L'acceptation des utilisateurs","La capacité du système à fonctionner en production : sauvegardes, récupération, maintenance","Les performances","La sécurité"],correct:1,explanation:"L'OAT (Operational Acceptance Testing) vérifie que le système peut être géré en production : procédures de sauvegarde/restauration, gestion des utilisateurs, maintenance, monitoring."},
  {id:300,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un rapport de synthèse de test contient ?",options:["Uniquement le nombre de tests","Résumé des activités, métriques clés, évaluation des risques, recommandations et décision de mise en production","La liste complète des tests","Le code source"],correct:1,explanation:"Le rapport de synthèse résume : activités réalisées, métriques (tests exécutés/réussis/échoués), défauts trouvés/résolus, évaluation des risques résiduels, recommandations."},

  // ─── CH2 : TESTS ET CYCLE DE VIE (suite) ───
  {id:301,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce qu'un sprint en Agile ?",options:["Une course rapide","Une itération courte et timeboxée (1-4 semaines) produisant un incrément potentiellement livrable","Un type de test","Une réunion d'équipe"],correct:1,explanation:"Un sprint est une itération fixe (souvent 2 semaines) dans Scrum où l'équipe développe un incrément de logiciel potentiellement livrable. Les tests font partie intégrante du sprint."},
  {id:302,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que la définition de 'Done' (DoD) en Agile ?",options:["La fin du projet","L'ensemble des critères qu'une user story doit satisfaire pour être considérée complète, incluant les tests","La définition d'un bug","L'approbation du client"],correct:1,explanation:"La DoD est l'ensemble des critères acceptés par l'équipe pour qu'une fonctionnalité soit 'done' : code écrit, tests unitaires passants, tests d'intégration passants, revue de code, documentation."},
  {id:303,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le développement piloté par les tests d'acceptation (ATDD) ?",options:["Tests après développement","Les critères d'acceptation sont définis AVANT le développement et servent de base aux tests","Un type de test de performance","Tests manuels uniquement"],correct:1,explanation:"ATDD (Acceptance Test-Driven Development) : les critères d'acceptation (ex: Gherkin/BDD) sont définis en collaboration (client, développeur, testeur) AVANT le développement."},
  {id:304,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le développement piloté par le comportement (BDD) apporte ?",options:["Un langage de programmation","Un langage naturel (Gherkin) pour exprimer les comportements attendus, partageable entre technique et métier","Des tests de performance","De l'automatisation uniquement"],correct:1,explanation:"BDD utilise Gherkin (Given/When/Then) pour décrire le comportement attendu en langage naturel. Cela favorise la collaboration et crée des tests lisibles par tous."},
  {id:305,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Dans quel niveau de test sont réalisés les tests de composants (TC) ?",options:["Niveau système","Niveau le plus bas : test d'une unité/composant isolé","Niveau intégration","Niveau acceptation"],correct:1,explanation:"Les tests de composants (ou tests unitaires) se font au niveau le plus bas, sur des composants individuels isolés des autres parties du système."},
  {id:306,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test d'intégration de composants (TIC) vise ?",options:["Tester chaque composant seul","Tester les interfaces et interactions entre composants intégrés","Tester le système complet","Tester avec les utilisateurs"],correct:1,explanation:"Le TIC teste les interfaces, interactions et dépendances entre composants déjà testés individuellement. Il détecte les problèmes d'intégration entre les parties."},
  {id:307,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la stratégie d'intégration 'big bang' ?",options:["Intégrer progressivement","Intégrer tous les composants en une seule fois et tester le système complet","Une méthode Agile","Un test de performance"],correct:1,explanation:"Big bang : tous les composants sont intégrés simultanément et testés ensemble. Avantage : simple. Inconvénient : difficile de localiser l'origine des défauts d'intégration."},
  {id:308,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la stratégie d'intégration descendante (top-down) ?",options:["Du bas vers le haut","Du composant de haut niveau vers les composants de bas niveau, en utilisant des stubs","De la base de données vers l'interface","De l'API vers l'UI"],correct:1,explanation:"Top-down : on commence par les composants de haut niveau (interfaces) et on progresse vers le bas, remplaçant les composants non encore développés par des stubs."},
  {id:309,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la stratégie d'intégration ascendante (bottom-up) ?",options:["Du haut vers le bas","Du composant de bas niveau vers les composants de haut niveau, en utilisant des drivers","De l'UI vers la base de données","De l'API vers le frontend"],correct:1,explanation:"Bottom-up : on commence par les composants de bas niveau (base de données, services) et on progresse vers le haut, utilisant des drivers pour simuler les appelants."},
  {id:310,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test système vérifie par rapport au test d'intégration ?",options:["Moins de choses","Le comportement du système complet dans son environnement de test, pas juste les interactions entre composants","La même chose","Uniquement les interfaces"],correct:1,explanation:"Le test système vérifie le comportement de bout en bout du système complet : fonctionnalités, non-fonctionnels (performance, sécurité). Il simule l'environnement réel d'utilisation."},
  {id:311,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la finalité du test d'intégration système (TIS) ?",options:["Tester les composants individuels","Tester les interfaces entre le système testé et d'autres systèmes ou services externes","Tester l'acceptation","Tester les performances"],correct:1,explanation:"Le TIS teste les interactions entre le système testé et les systèmes externes (bases de données, API tierces, services). Il s'effectue après le test système."},
  {id:312,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test d'acceptation alpha ?",options:["Le premier test","Test réalisé par les utilisateurs ou clients dans les locaux du développeur, avant la beta","Test de performance","Test automatisé"],correct:1,explanation:"L'alpha testing se déroule chez le développeur/fournisseur avec de vrais utilisateurs ou des utilisateurs sélectionnés. C'est un test interne avant la sortie publique."},
  {id:313,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test d'acceptation bêta ?",options:["Un test interne","Test réalisé par des utilisateurs réels dans leur propre environnement, sans supervision du développeur","Un test de performance","Un test de sécurité"],correct:1,explanation:"Le bêta testing est réalisé par un groupe sélectionné d'utilisateurs dans leur propre environnement de travail, sans présence du développeur. Recueille du feedback réel."},
  {id:314,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de conformité (compliance testing) vérifie ?",options:["La performance","Que le système respecte les normes, réglementations ou standards applicables","L'interface utilisateur","La base de données"],correct:1,explanation:"Le test de conformité vérifie que le système respecte les exigences légales, réglementaires (RGPD, PCI-DSS, ISO) ou les standards de l'industrie."},
  {id:315,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Dans DevOps, qu'est-ce que 'shift-left' signifie ?",options:["Déplacer les testeurs à gauche","Réaliser les tests plus tôt dans le cycle de développement","Automatiser tous les tests","Supprimer les tests manuels"],correct:1,explanation:"Shift-left : anticiper les tests le plus tôt possible dans le cycle de développement. Inclut les revues d'exigences, le TDD, les tests unitaires par les développeurs."},
  {id:316,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que l'intégration continue (CI) implique pour les tests ?",options:["Tests uniquement en fin de sprint","Tests automatisés déclenchés à chaque commit pour détecter les régressions rapidement","Tests manuels quotidiens","Tests de performance uniquement"],correct:1,explanation:"En CI, chaque commit déclenche automatiquement une suite de tests (unitaires, intégration). Les défauts sont détectés rapidement, réduisant le coût de correction."},
  {id:317,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la différence entre test de régression complet et partiel ?",options:["Aucune","Complet : toute la suite de tests ; Partiel : sous-ensemble sélectionné selon l'impact des changements","Complet est toujours meilleur","Partiel est automatisé"],correct:1,explanation:"La régression complète ré-exécute toute la suite. La régression partielle (sélective) choisit les tests les plus pertinents selon l'analyse d'impact des changements, pour gagner du temps."},
  {id:318,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de maintenance vérifie ?",options:["La qualité du code","Les effets des modifications apportées à un système en production","La performance","La sécurité"],correct:1,explanation:"Le test de maintenance vérifie que les changements apportés à un système existant (corrections, évolutions, migration) n'ont pas introduit de régressions et fonctionnent comme prévu."},
  {id:319,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce qu'une pyramide de tests représente ?",options:["La hiérarchie de l'équipe","La distribution recommandée des tests : beaucoup de tests unitaires, moins d'intégration, encore moins d'UI","Le coût des tests","La priorité des défauts"],correct:1,explanation:"La pyramide des tests (Martin Fowler) recommande : beaucoup de tests unitaires (rapides, peu coûteux), moins de tests d'intégration, et encore moins de tests E2E (lents, coûteux)."},
  {id:320,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de bout en bout (end-to-end, E2E) vérifie ?",options:["Un seul composant","Un flux complet du début à la fin, à travers tous les composants et systèmes","La base de données","L'API uniquement"],correct:1,explanation:"Les tests E2E vérifient des scénarios utilisateurs complets de A à Z, traversant tous les couches (UI, API, base de données, services externes). Ils sont lents mais très representatifs."},
  {id:321,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test contrat (contract testing) vérifie ?",options:["Les contrats légaux","Que les interactions entre services respectent un contrat d'API défini","La performance des contrats","La sécurité"],correct:1,explanation:"Le contract testing (ex: Pact) vérifie que les interactions entre microservices respectent un contrat défini. Chaque service teste qu'il respecte ses engagements envers ses consommateurs."},
  {id:322,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la différence entre test fonctionnel et test de régression ?",options:["Aucune","Fonctionnel : teste de nouvelles fonctionnalités ; Régression : vérifie que les anciens comportements sont préservés","Régression est plus important","Fonctionnel est automatisé"],correct:1,explanation:"Le test fonctionnel vérifie qu'une fonctionnalité fonctionne correctement. Le test de régression vérifie que les fonctionnalités existantes continuent de fonctionner après des modifications."},
  {id:323,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce qu'un test de smoke (smoke test) ?",options:["Un test de performance","Un ensemble minimal de tests pour vérifier que les fonctionnalités de base fonctionnent avant des tests plus approfondis","Un test de sécurité","Un test d'acceptation"],correct:1,explanation:"Un smoke test (ou test sanity) vérifie que les fonctionnalités essentielles d'un build fonctionnent. Il permet de décider si le build mérite des tests plus approfondis."},
  {id:324,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce qu'un test de sanité (sanity test) ?",options:["Un test psychiatrique","Vérification rapide après une correction pour confirmer que la partie spécifique fonctionne","Un test de performance","Un test de sécurité"],correct:1,explanation:"Un sanity test vérifie rapidement qu'une fonctionnalité spécifique ou une correction fonctionne correctement, sans couvrir l'ensemble du système comme un test de régression."},
  {id:325,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la finalité du test de mutation ?",options:["Tester la performance","Évaluer la qualité des tests en injectant des défauts artificiels (mutants) et vérifiant que les tests les détectent","Tester la sécurité","Générer des cas de test"],correct:1,explanation:"Le test de mutation injecte des modifications intentionnelles (mutants) dans le code. Si les tests ne détectent pas ces mutants, les tests sont insuffisants. Cela mesure leur efficacité."},

  // ─── CH3 : TESTS STATIQUES (suite) ───
  {id:326,chapter:3,chapterName:"Tests statiques",question:"Quelle est la définition des tests statiques ?",options:["Tests sans données","Techniques d'examen des artefacts sans exécuter le code","Tests en laboratoire","Tests de performance"],correct:1,explanation:"Les tests statiques examinent les artefacts (code, documents, spécifications) sans les exécuter. Ils incluent les revues (manuelles) et l'analyse statique (outil)."},
  {id:327,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre revue informelle et inspection ?",options:["Aucune","Informelle : pas de processus défini, retours ad hoc ; Inspection : processus formel avec rôles, critères d'entrée/sortie, métriques","Informelle est meilleure","Inspection est trop coûteuse"],correct:1,explanation:"Revue informelle : flexible, pas de processus strict. Inspection : la plus formelle, avec rôles définis (auteur, inspecteur, modérateur, enregistreur), critères stricts et métriques."},
  {id:328,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'une revue par les pairs (peer review) ?",options:["Une revue faite par des pairs","Examen d'un artefact par des collègues de même niveau pour trouver des défauts","Une inspection formelle","Une revue de performance"],correct:1,explanation:"La revue par les pairs est un examen informel ou semi-formel d'un artefact par des collègues. Elle peut prendre la forme de walkthroughs, d'inspections techniques ou de revues de code."},
  {id:329,chapter:3,chapterName:"Tests statiques",question:"Quelle est la responsabilité du modérateur dans une inspection ?",options:["Écrire le document","Faciliter la réunion, s'assurer que le processus est suivi, gérer les divergences","Trouver tous les défauts","Corriger les défauts"],correct:1,explanation:"Le modérateur (facilitateur) dirige la réunion d'inspection : s'assure que le processus est respecté, gère le temps, recueille les anomalies, et prend les décisions de processus."},
  {id:330,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que l'analyse de flux de données (data flow analysis) détecte ?",options:["Les flux réseau","Des anomalies dans l'utilisation des variables : variables définies mais non utilisées, utilisées avant définition","Les flux de travail","Les flux d'argent"],correct:1,explanation:"L'analyse de flux de données trace comment les variables sont définies, utilisées et supprimées. Elle détecte : variable définie sans être utilisée, utilisée avant être initialisée, définie deux fois."},
  {id:331,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'une checklist dans une revue ?",options:["Une liste de tâches","Une liste d'éléments spécifiques à vérifier pour s'assurer qu'aucun aspect important n'est oublié","La liste des participants","Le planning de revue"],correct:1,explanation:"Une checklist liste les aspects clés à vérifier (ex: 'les préconditions sont-elles définies ?', 'les cas limites sont-ils couverts ?'). Elle guide systématiquement les reviewers."},
  {id:332,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'un walkthrough de test ?",options:["Une présentation commerciale","L'auteur guide les participants à travers l'artefact pour recueillir leurs commentaires","Un test d'interface","Une revue de performance"],correct:1,explanation:"Walkthrough : l'auteur présente l'artefact étape par étape aux reviewers. Objectif : transfert de connaissances et détection des anomalies, dans une atmosphère collaborative."},
  {id:333,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre revue technique et inspection ?",options:["Aucune","Revue technique : axée sur la solution technique, menée par des pairs ; Inspection : processus formel avec métriques","Revue technique est plus formelle","Inspection n'a pas de réunion"],correct:1,explanation:"Revue technique : peer review menée par des experts techniques, évalue conformité aux standards. Inspection : la plus formelle, avec entrée/sortie documentées, métriques de défauts."},
  {id:334,chapter:3,chapterName:"Tests statiques",question:"Quelle est la valeur ajoutée des revues par rapport aux tests dynamiques ?",options:["Les revues remplacent les tests","Trouver des défauts tôt (avant l'exécution du code), réduire le coût de correction, améliorer la compréhension","Les revues sont moins efficaces","Les revues sont uniquement documentaires"],correct:1,explanation:"Avantages des revues : détection précoce (moins chère), correction possible avant le développement, amélioration de la qualité des spécifications, transfert de connaissances."},
  {id:335,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que l'analyse statique peut détecter dans le code ?",options:["Uniquement des fautes de frappe","Violations de standards, variables non initialisées, code mort, complexité élevée, vulnérabilités de sécurité","Uniquement les erreurs de syntaxe","Les bugs fonctionnels uniquement"],correct:1,explanation:"L'analyse statique (SonarQube, ESLint) détecte : violations de coding standards, bugs potentiels (NullPointerException), code mort, métriques de complexité, vulnérabilités de sécurité."},
  {id:336,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue d'exigences permet de détecter ?",options:["Des bugs de code","Des ambiguïtés, contradictions, exigences non testables, exigences manquantes","Des erreurs de déploiement","Des problèmes de performance"],correct:1,explanation:"La revue d'exigences détecte : ambiguïtés (mots comme 'souvent', 'rapidement'), contradictions entre exigences, exigences non testables, exigences manquantes, incompréhensions."},
  {id:337,chapter:3,chapterName:"Tests statiques",question:"Quelle est la métrique principale mesurée lors d'une inspection formelle ?",options:["La durée de la réunion","Le taux de défauts par heure de revue (défauts trouvés / effort investi)","Le nombre de participants","Le coût de la revue"],correct:1,explanation:"La densité de défauts (défauts/heure) est la métrique clé d'une inspection. Elle permet d'évaluer l'efficacité du processus et de comparer les revues entre elles."},
  {id:338,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que le code mort (dead code) ?",options:["Code d'un développeur décédé","Code qui ne peut jamais être atteint ou exécuté pendant l'exécution normale du programme","Code commenté","Code obsolète documenté"],correct:1,explanation:"Le code mort est du code inaccessible (après un return, dans une branche toujours fausse) ou inutilisé (fonctions jamais appelées). Il alourdit le code sans valeur ajoutée."},
  {id:339,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre un défaut et une anomalie dans le contexte des revues ?",options:["Aucune","Défaut : erreur réelle dans l'artefact ; Anomalie : tout écart par rapport à ce qui est attendu (peut être un défaut, une suggestion ou une question)","Anomalie est plus grave","Défaut est documenté"],correct:1,explanation:"Anomalie = tout écart identifié lors d'une revue (défaut, question, amélioration suggérée). Défaut = erreur confirmée. Les anomalies sont classifiées lors de la revue."},
  {id:340,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre tests statiques et tests dynamiques du point de vue de l'exécution ?",options:["Aucune","Statiques : n'exécutent pas le logiciel ; Dynamiques : exécutent le logiciel","Statiques sont plus rapides","Dynamiques sont moins efficaces"],correct:1,explanation:"La distinction fondamentale : tests statiques examinent les artefacts sans exécution (revues, analyse statique). Tests dynamiques exécutent le logiciel avec des données d'entrée."},
  {id:341,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la métrique de complexité cyclomatique mesure ?",options:["La vitesse du code","Le nombre de chemins indépendants dans le code, lié au nombre de décisions","La taille du code","Le couplage entre modules"],correct:1,explanation:"La complexité cyclomatique (McCabe) = nombre de chemins indépendants = nombre de décisions + 1. Une complexité > 10 est souvent considérée comme trop élevée et risquée."},
  {id:342,chapter:3,chapterName:"Tests statiques",question:"Dans quelle phase du cycle de vie les revues sont-elles particulièrement bénéfiques ?",options:["Uniquement en fin de projet","Le plus tôt possible : revue d'exigences, de conception, avant le codage","Uniquement pendant les tests","Uniquement après le déploiement"],correct:1,explanation:"Plus une revue est précoce, moins le coût de correction est élevé. Les revues d'exigences et de conception sont particulièrement rentables car elles évitent des erreurs de conception coûteuses."},
  {id:343,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue d'architecture logicielle évalue ?",options:["L'esthétique du code","La structure globale du système, les décisions de conception, les risques techniques et la conformité aux exigences","La performance","La sécurité uniquement"],correct:1,explanation:"La revue d'architecture évalue : structure et cohérence du système, décisions techniques, risques architecturaux, conformité aux exigences non-fonctionnelles, maintenabilité."},
  {id:344,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'un facteur clé de succès pour une revue efficace ?",options:["Revues longues et exhaustives","Objectifs clairs, préparation individuelle, bonne ambiance, focus sur les défauts (pas les personnes)","Participation de tous les managers","Revues uniquement par des experts externes"],correct:1,explanation:"Facteurs de succès : objectifs clairs, critères d'entrée respectés, préparation individuelle, culture sans blame (focus défauts/artefacts, pas personnes), suivi des anomalies."},
  {id:345,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre analyse statique manuelle et automatique ?",options:["Aucune","Manuelle : revues humaines ; Automatique : outils analysant le code (linters, SonarQube)","Automatique est moins efficace","Manuelle est plus rapide"],correct:1,explanation:"Statique manuel = revues (humain lit et analyse). Statique automatique = outils (linters, analyseurs de code) qui analysent le code selon des règles programmées, sans intervention humaine."},
  {id:346,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'une revue d'exigences peut révéler comme type de problème ?",options:["Uniquement des fautes d'orthographe","Exigences contradictoires, ambiguës, non testables, manquantes ou irréalistes","Uniquement des problèmes techniques","Des problèmes de performance"],correct:1,explanation:"Types de problèmes détectés : contradictions entre exigences, ambiguïtés (termes vagues), exigences non testables (comment vérifier 'convivial'?), incomplétudes, irréalisme."},
  {id:347,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue de code (code review) vise ?",options:["Évaluer les développeurs","Trouver des défauts, améliorer la qualité du code, partager les connaissances et respecter les standards","Approuver le code pour la production","Calculer les métriques"],correct:1,explanation:"La revue de code : détecte les défauts, vérifie la conformité aux standards, partage les bonnes pratiques, améliore la lisibilité et la maintenabilité. Peut être formelle ou informelle."},
  {id:348,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'un artefact de test peut être soumis à une revue ?",options:["Uniquement le code","Tout artefact : exigences, plans de test, cas de test, scripts, spécifications de conception","Uniquement la documentation","Uniquement les rapports"],correct:1,explanation:"Tout artefact peut être reviewé : exigences, spécifications, plans et cas de test, scripts d'automatisation, spécifications de conception, code source, manuels utilisateur."},

  // ─── CH4 : TECHNIQUES DE TEST (suite) ───
  {id:349,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de partitionnement en classes d'équivalence assume ?",options:["Toutes les valeurs sont équivalentes","Les valeurs d'une même partition seront traitées de la même façon, donc un seul test par partition suffit","Il faut tester toutes les valeurs","Les partitions ne se chevauchent pas toujours"],correct:1,explanation:"La partition d'équivalence assume que si une valeur d'une partition révèle un défaut, toutes les valeurs de cette partition le révèleront. Un seul test représentatif par partition suffit."},
  {id:350,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que l'analyse de la valeur limite (BVA) ?",options:["Analyser les valeurs moyennes","Tester les valeurs aux extrémités des partitions d'équivalence, là où les défauts sont les plus fréquents","Analyser les valeurs interdites","Tester aléatoirement"],correct:1,explanation:"La BVA teste les valeurs aux frontières : valeur limite inférieure, valeur juste en dessous, valeur limite supérieure, valeur juste au-dessus. Les défauts se concentrent aux limites."},
  {id:351,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de table de décision permet de tester ?",options:["Les performances","Les combinaisons de conditions d'entrée et leurs effets sur les actions/résultats","L'interface utilisateur","La sécurité"],correct:1,explanation:"La table de décision modélise les règles de gestion : chaque colonne est une combinaison de conditions (entrées), chaque ligne est une condition ou action (sortie). Utile pour les logiques complexes."},
  {id:352,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test de transition d'état (state transition) modélise ?",options:["Les transitions de personnel","Comment le système change d'état en réponse à des événements, et les transitions valides/invalides","Les transitions de données","Les transitions de réseau"],correct:1,explanation:"State transition : modélise les états du système (ex: Ouvert/Fermé/Verrouillé), les événements déclencheurs et les transitions. Teste les séquences valides et invalides."},
  {id:353,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par cas d'utilisation permet ?",options:["Tester les performances","Dériver des tests depuis les cas d'utilisation qui décrivent les interactions acteur-système","Tester le code","Tester la base de données"],correct:1,explanation:"Les cas d'utilisation décrivent comment les acteurs interagissent avec le système. Les tests en dérivés couvrent les scénarios nominaux, alternatifs et d'erreur décrits dans les UC."},
  {id:354,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la couverture des instructions (statement coverage) mesure ?",options:["La vitesse d'exécution","Le pourcentage d'instructions du code exécutées par les tests","Le nombre de tests","La complexité du code"],correct:1,explanation:"Statement coverage = (instructions exécutées / total instructions) × 100. 100% signifie que chaque instruction a été exécutée au moins une fois par les tests."},
  {id:355,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre couverture des instructions et couverture des branches ?",options:["Aucune","Instructions : chaque ligne exécutée ; Branches : chaque branche (if/else, chaque cas) testée","Branches est plus facile","Instructions est plus fort"],correct:1,explanation:"Couverture branches est plus forte que couverture instructions. 100% branches implique 100% instructions. Mais 100% instructions ne garantit pas 100% branches (un if sans else)."},
  {id:356,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de chemin (path coverage) exige ?",options:["Tester un seul chemin","Exécuter tous les chemins possibles à travers le code","Tester les chemins les plus courts","Tester uniquement les chemins nominaux"],correct:1,explanation:"La couverture de chemins exige que chaque chemin possible (combinaison de branches) soit exécuté. Elle est souvent infaisable car le nombre de chemins peut être infini."},
  {id:357,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de devinette d'erreur (error guessing) utilise ?",options:["Un algorithme","L'expérience, la connaissance des défauts courants et l'intuition du testeur","Des données aléatoires","Des outils automatisés"],correct:1,explanation:"L'error guessing (devinette d'erreur) est une technique informelle basée sur l'expérience du testeur : il anticipe les types d'erreurs courants et crée des tests pour les provoquer."},
  {id:358,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par paires (pairwise) vise ?",options:["Tester en binôme","Tester toutes les combinaisons de deux paramètres pour maximiser la couverture des interactions","Tester deux systèmes","Tester deux versions"],correct:1,explanation:"Pairwise (all-pairs) : teste toutes les combinaisons possibles de deux paramètres à la fois. Réduit drastiquement le nombre de tests par rapport au test exhaustif tout en gardant une bonne couverture."},
  {id:359,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce qu'un test basé sur les risques implique ?",options:["Tester aléatoirement","Prioriser les tests selon la probabilité et l'impact des défauts potentiels","Tester uniquement les risques de sécurité","Éviter les tests risqués"],correct:1,explanation:"Test basé sur les risques : identifier les risques qualité, évaluer leur probabilité et impact, et allouer les efforts de test en priorité aux zones les plus risquées."},
  {id:360,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre partition d'équivalence valide et invalide ?",options:["Aucune","Valide : valeurs acceptables par le système ; Invalide : valeurs hors des limites que le système doit rejeter","Invalide n'existe pas","Valide est plus importante"],correct:1,explanation:"Partition valide : valeurs que le système doit accepter et traiter normalement. Partition invalide : valeurs hors limites que le système doit rejeter ou gérer comme erreur."},
  {id:361,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test en couverture de condition (condition coverage) exige ?",options:["Tester chaque ligne","Chaque condition booléenne dans chaque décision doit être évaluée à true ET à false","Tester uniquement les conditions vraies","Tester uniquement les branches"],correct:1,explanation:"Condition coverage : chaque condition atomique (A, B dans 'if A AND B') doit être évaluée à true ET false indépendamment. Plus fort que branch coverage."},
  {id:362,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de conception basée sur des spécifications formelles utilise ?",options:["Des langages naturels","Des notations formelles mathématiques (Z, B, Alloy) pour dériver des tests de façon rigoureuse","Des diagrammes UML uniquement","Des cas d'utilisation"],correct:1,explanation:"Les techniques basées sur spécifications formelles utilisent des notations mathématiques pour décrire le comportement attendu et dériver des tests de façon formelle et exhaustive."},
  {id:363,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la valeur de combiner plusieurs techniques de test ?",options:["Augmente la complexité inutilement","Augmente la couverture globale en compensant les limites de chaque technique individuelle","Chaque technique suffit seule","Les techniques se contredisent"],correct:1,explanation:"Combiner BVA + partitions d'équivalence + test d'état couvre différents aspects. Chaque technique a ses forces et faiblesses ; la combinaison améliore la couverture globale."},
  {id:364,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce qu'un graphe cause-effet permet de faire ?",options:["Modéliser les causes de bugs","Transformer les exigences en table de décision systématiquement en modélisant relations cause-effet","Visualiser l'architecture","Modéliser les flux de données"],correct:1,explanation:"Graphe cause-effet : modélise graphiquement les relations entre causes (conditions d'entrée) et effets (actions/sorties). Permet de dériver une table de décision complète."},
  {id:365,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre test boîte blanche et couverture de code ?",options:["Aucune","Boîte blanche est une approche de conception de tests ; couverture de code est une métrique mesurant l'étendue des tests","Couverture de code est plus importante","Boîte blanche ne mesure pas la couverture"],correct:1,explanation:"Boîte blanche = approche de conception de tests basée sur la structure interne. Couverture de code = métrique résultante qui mesure le % de code couvert par ces tests."},
  {id:366,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test aléatoire (random testing) ?",options:["Tests sans stratégie","Génération aléatoire de données d'entrée pour tester le système, utile pour trouver des défauts inattendus","Tests manuels aléatoires","Tests non reproductibles uniquement"],correct:1,explanation:"Test aléatoire (fuzzing) : génère des entrées aléatoires ou semi-aléatoires. Utile pour tester la robustesse, trouver des crashes inattendus, et les problèmes de validation d'entrée."},
  {id:367,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par scénario ?",options:["Tests en laboratoire","Création de tests basés sur des histoires réalistes décrivant comment le système est utilisé","Tests de performance","Tests de sécurité"],correct:1,explanation:"Test par scénario : créer des tests basés sur des utilisations réalistes du système (ex: 'un client commande, paye, et reçoit sa commande'). Proche des cas d'utilisation réels."},
  {id:368,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la finalité de la couverture Modified Condition/Decision Coverage (MC/DC) ?",options:["Couvrir toutes les lignes","Vérifier que chaque condition dans chaque décision affecte indépendamment le résultat","Couvrir les chemins","Couvrir les fonctions"],correct:1,explanation:"MC/DC exige que chaque condition ait une influence indépendante sur la décision. Standard requis pour les logiciels critiques (avionique DO-178C). Plus fort que condition/decision coverage."},

  // ─── CH5 : GESTION DES TESTS (suite) ───
  {id:369,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre risque produit et risque projet ?",options:["Aucune","Risque produit : défauts dans le logiciel ; Risque projet : événements menaçant le succès du projet (planning, budget)","Risque produit est plus grave","Risque projet est géré par les testeurs"],correct:1,explanation:"Risque produit : risque de défaillance du logiciel affectant les utilisateurs (qualité, fiabilité). Risque projet : risques organisationnels menaçant le projet (retards, budget, ressources)."},
  {id:370,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion de configuration apporte aux tests ?",options:["Gère les configurations réseau","Assure le contrôle de version des artefacts de test et garantit la reproductibilité des tests","Gère les configurations matérielles","Gère les configurations utilisateurs"],correct:1,explanation:"La gestion de configuration assure : contrôle de version du testware, identification des baselines, reproductibilité (mêmes tests, mêmes données, même environnement = mêmes résultats)."},
  {id:371,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'une stratégie de test basée sur les risques implique ?",options:["Éviter tous les risques","Allouer les ressources de test proportionnellement à la probabilité et l'impact des risques identifiés","Tester aléatoirement","Tester uniquement les risques de sécurité"],correct:1,explanation:"Stratégie basée sur les risques : identifier les risques qualité, évaluer leur probabilité × impact, prioriser les tests vers les zones à risque élevé pour maximiser l'efficacité."},
  {id:372,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un indicateur de qualité (KPI) de test typique ?",options:["Le nombre de testeurs","Couverture des exigences, densité de défauts, efficacité de détection des défauts, temps de réponse","Le budget consommé uniquement","Le nombre de réunions"],correct:1,explanation:"KPIs typiques : % exigences couvertes, nombre/gravité des défauts, efficacité de détection (DDE), temps de réponse aux défauts, couverture de code, temps d'exécution."},
  {id:373,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'efficacité de détection des défauts (DDE) mesure ?",options:["La vitesse de détection","Le pourcentage de défauts trouvés par les tests avant la production vs total des défauts","Le nombre de testeurs","L'efficacité des outils"],correct:1,explanation:"DDE = (défauts trouvés avant production / total défauts trouvés) × 100. Mesure quelle proportion des défauts a été détectée en interne avant que les utilisateurs ne les trouvent."},
  {id:374,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre test indépendant et test intégré à l'équipe ?",options:["Aucune","Test indépendant : équipe séparée du développement, plus objectif ; Test intégré : testeurs dans l'équipe Agile, plus rapide","Test indépendant est toujours meilleur","Test intégré n'existe pas"],correct:1,explanation:"Test indépendant : objectivité, perspective externe. Test intégré (embedded tester en Agile) : réactivité, collaboration étroite, feedback rapide. Les deux ont des avantages selon le contexte."},
  {id:375,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le plan de test doit contenir selon l'ISTQB ?",options:["Uniquement les cas de test","Contexte, objectifs, stratégie, ressources, planning, risques, critères d'entrée/sortie, et livrables de test","Uniquement le budget","Uniquement les dates"],correct:1,explanation:"Un plan de test inclut : contexte, objectifs, périmètre, stratégie, ressources et responsabilités, planning, environnements, risques, critères d'entrée/sortie, livrables attendus."},
  {id:376,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre estimation par analogie et estimation par expertise ?",options:["Aucune","Analogie : basée sur des projets similaires passés ; Expertise : basée sur le jugement d'experts","Analogie est plus précise","Expertise est moins fiable"],correct:1,explanation:"Estimation par analogie : comparer avec un projet similaire terminé. Estimation par expertise : consulter des experts (planning poker en Agile, Delphi). Les deux ont des forces différentes."},
  {id:377,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un défaut de priorité 'bloquant' (blocker) signifie ?",options:["Un défaut mineur","Un défaut qui empêche complètement la poursuite des tests ou l'utilisation du système","Un défaut futur","Un défaut de performance"],correct:1,explanation:"Blocker : le défaut rend impossible la poursuite des tests ou empêche le système de fonctionner. Nécessite une correction immédiate avant de pouvoir continuer."},
  {id:378,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre sévérité et priorité d'un défaut ?",options:["Aucune","Sévérité : impact technique du défaut ; Priorité : urgence de la correction business","Sévérité est toujours égale à la priorité","Priorité est technique"],correct:1,explanation:"Sévérité = impact technique (blocker, critique, majeur, mineur). Priorité = urgence de correction business (haute, moyenne, basse). Un défaut cosmétique peut avoir haute priorité si visible par clients importants."},
  {id:379,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le cycle de vie d'un défaut comprend ?",options:["Uniquement ouvert et fermé","Ouvert → En cours → Corrigé → En test → Fermé (ou Rejeté/Différé/Dupliqué)","Trouvé et oublié","Rapporté et corrigé uniquement"],correct:1,explanation:"Cycle de vie d'un défaut : Nouveau → Affecté → En cours de correction → Corrigé → En re-test → Fermé. États alternatifs : Rejeté (pas un bug), Différé, Dupliqué, Non reproductible."},
  {id:380,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le test basé sur les sessions (session-based testing) ?",options:["Tests en séance plénière","Tests exploratoires structurés en sessions timeboxées avec un objectif de mission défini","Tests en base de données","Tests de performance en sessions"],correct:1,explanation:"Session-based testing : sessions timeboxées (60-90 min) d'exploration avec une 'mission' définie. Combine structure et flexibilité du test exploratoire. Meilleure traçabilité."},
  {id:381,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la responsabilité du test manager par rapport au périmètre de test ?",options:["Définir le code à tester","Définir ce qui sera et ne sera pas testé, basé sur les risques, les exigences et les contraintes","Exécuter les tests","Corriger les défauts"],correct:1,explanation:"Le test manager définit le périmètre (scope) : quelles fonctionnalités, niveaux, types de tests seront inclus/exclus, basé sur les risques, l'importance business, les ressources disponibles."},
  {id:382,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion des défauts inclut ?",options:["Uniquement la correction","Rapporter, classer, prioriser, affecter, suivre, corriger, re-tester et fermer les défauts","Uniquement la détection","Uniquement le suivi"],correct:1,explanation:"La gestion des défauts englobe le cycle complet : détection, rapport (avec toutes les infos pour reproduire), classification, priorisation, affectation, correction, re-test, clôture."},
  {id:383,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre test formel et informel du point de vue de la gestion ?",options:["Aucune","Formel : processus documenté, métriques, critères stricts ; Informel : flexible, moins de documentation","Formel est toujours meilleur","Informel est plus rapide"],correct:1,explanation:"Test formel : plan documenté, critères d'entrée/sortie définis, métriques collectées, approbations requises. Test informel : ad hoc, exploratoire, moins de documentation, plus flexible."},
  {id:384,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le tableau de bord de test (test dashboard) affiche ?",options:["Uniquement le nombre de tests","L'état d'avancement des tests, métriques clés, tendances de défauts, et alertes pour les décideurs","La liste des testeurs","Le code source"],correct:1,explanation:"Un tableau de bord de test donne une vue en temps réel : tests exécutés/réussis/échoués, défauts ouverts/fermés, couverture, risques, tendances. Permet aux managers de prendre des décisions."},
  {id:385,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la sélection de tests de régression doit considérer ?",options:["Exécuter tous les tests toujours","L'impact des changements, les zones à risque, les tests de smoke, les tests automatisés disponibles","Uniquement les nouveaux tests","Uniquement les tests échoués précédemment"],correct:1,explanation:"Sélection de régression : analyser l'impact des changements, identifier les zones affectées, prioriser les tests critiques (smoke), intégrer les tests de confirmation des défauts corrigés."},
  {id:386,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un environnement de test doit fournir ?",options:["Uniquement un serveur","Toutes les ressources nécessaires : matériel, logiciel, données, outils, configuration pour exécuter les tests de façon reproductible","Uniquement les données","Uniquement les outils"],correct:1,explanation:"Environnement de test = matériel + logiciel (OS, middleware) + données de test + configuration réseau + outils + accès. Doit être stable, contrôlé et représentatif de la production."},
  {id:387,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'effort de test est principalement influencé par ?",options:["Uniquement la taille du système","Complexité du système, risques, niveaux de test requis, compétences de l'équipe, outillage disponible","Uniquement le budget","Uniquement le délai"],correct:1,explanation:"L'effort dépend de : complexité fonctionnelle, risques, niveaux et types de test requis, qualité des exigences, réutilisation du testware, outillage, expérience de l'équipe."},

  // ─── CH6 : OUTILS DE TEST (suite) ───
  {id:388,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que Selenium est principalement utilisé pour ?",options:["Tests de performance","Automatisation des tests d'interface web (navigateur)","Gestion des défauts","Analyse statique de code"],correct:1,explanation:"Selenium est un framework open-source pour automatiser les tests de navigateurs web. Il permet de simuler les actions utilisateur (clics, saisies) sur des applications web."},
  {id:389,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que JMeter est principalement utilisé pour ?",options:["Tests fonctionnels","Tests de performance et de charge sur des applications web et services","Gestion des cas de test","Analyse de code"],correct:1,explanation:"Apache JMeter est un outil open-source de test de performance : simule des milliers d'utilisateurs virtuels, mesure les temps de réponse, le débit et la stabilité."},
  {id:390,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que SonarQube permet de faire ?",options:["Exécuter des tests automatisés","Analyser statiquement la qualité du code : bugs, vulnérabilités, code smells, couverture","Gérer les défauts","Simuler des charges"],correct:1,explanation:"SonarQube est une plateforme d'analyse statique continue : détecte bugs, vulnérabilités, code smells, mesure la dette technique et la couverture de tests. S'intègre en CI/CD."},
  {id:391,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que Cypress apporte par rapport à Selenium ?",options:["Cypress est moins bon","Cypress s'exécute directement dans le navigateur (architecture différente), donnant plus de contrôle et de vitesse pour les tests web modernes","Cypress ne supporte pas JavaScript","Cypress est uniquement pour mobile"],correct:1,explanation:"Cypress : exécution dans le navigateur, accès direct au DOM et aux événements réseau, rechargement automatique, debugging plus facile. Particulièrement adapté aux SPAs JavaScript."},
  {id:392,chapter:6,chapterName:"Outils de test",question:"Quelle est la finalité d'un outil de gestion des exigences dans le contexte des tests ?",options:["Remplacer les exigences","Établir et maintenir la traçabilité entre exigences et cas de test pour mesurer la couverture","Générer du code","Remplacer le plan de test"],correct:1,explanation:"Un outil de gestion des exigences (Jira, Doors, ReqIF) permet de lier chaque exigence aux cas de test correspondants, mesurant la couverture et l'impact des changements d'exigences."},
  {id:393,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de test mobile spécifique doit gérer ?",options:["Uniquement l'interface web","Diversité des appareils/OS/résolutions, émulateurs/simulateurs, interactions tactiles, performances réseau mobile","Uniquement les tests de charge","Uniquement les tests de sécurité"],correct:1,explanation:"Outils de test mobile (Appium, XCTest, Espresso) : gèrent la fragmentation (OS/écrans), les interactions tactiles, les spécificités mobiles (batterie, orientation, interruptions)."},
  {id:394,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que le test de mutation comme outil mesure ?",options:["La couverture de code","L'efficacité des cas de test en injectant des mutants et vérifiant que les tests les tuent","La performance","La sécurité"],correct:1,explanation:"Outils de mutation (PIT, MutPy) : introduisent des mutations dans le code (changer + en -, inverser conditions) et vérifient que les tests détectent ces changements (taux de survie des mutants)."},
  {id:395,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de mock/stub comme Mockito permet ?",options:["Créer de faux utilisateurs","Simuler des dépendances externes pour tester un composant en isolation","Simuler des performances","Générer des données de test"],correct:1,explanation:"Mockito, WireMock : permettent de créer des doublures de test (mocks/stubs) pour remplacer les dépendances (base de données, API externe) lors des tests unitaires et d'intégration."},
  {id:396,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de test de sécurité DAST (Dynamic Application Security Testing) fait ?",options:["Analyse statiquement le code","Teste l'application en cours d'exécution pour trouver des vulnérabilités de sécurité","Génère de la documentation","Mesure les performances"],correct:1,explanation:"DAST (OWASP ZAP, Burp Suite) : teste l'application dynamiquement (boîte noire) en simulant des attaques réelles (injection SQL, XSS, CSRF) pendant l'exécution."},
  {id:397,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que le retour sur investissement (ROI) d'un outil de test doit prendre en compte ?",options:["Uniquement le prix de licence","Coût total (licence, formation, maintenance, infrastructure) vs économies (temps gagné, défauts évités, qualité)","Uniquement les économies","Uniquement le temps"],correct:1,explanation:"ROI d'un outil : (économies réalisées - coût total de possession) / coût total. Inclure : licence, formation, intégration, maintenance, et les économies de temps et de qualité obtenues."},
  {id:398,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que TestRail ou Zephyr permettent de faire ?",options:["Automatiser les tests","Gérer les cas de test, les plans d'exécution, suivre les résultats et générer des rapports de test","Analyser le code","Simuler des charges"],correct:1,explanation:"TestRail, Zephyr, Xray : outils de Test Management permettant d'organiser les cas de test, planifier les cycles d'exécution, enregistrer les résultats et générer des rapports et métriques."},
  {id:399,chapter:6,chapterName:"Outils de test",question:"Quelle est la principale raison d'intégrer les outils de test dans un pipeline CI/CD ?",options:["Ralentir le déploiement","Automatiser le feedback qualité à chaque changement de code, détectant les régressions rapidement","Remplacer les testeurs","Augmenter les coûts"],correct:1,explanation:"Intégration CI/CD : chaque commit déclenche automatiquement les tests. Le feedback immédiat permet de corriger les régressions avant qu'elles ne s'accumulent et coûtent cher."},
  {id:400,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil d'accessibilité (accessibility testing tool) vérifie ?",options:["L'accès réseau","La conformité du logiciel aux standards d'accessibilité (WCAG) pour les personnes handicapées","La sécurité d'accès","Les performances d'accès"],correct:1,explanation:"Outils d'accessibilité (Axe, Lighthouse, NVDA) : vérifient la conformité WCAG (contraste, structure HTML, navigation clavier, compatibilité lecteurs d'écran) pour les personnes handicapées."},

  // ─── CH1 : FONDAMENTAUX (fin) ───
  {id:401,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le principe 'les tests dépendent du contexte' signifie ?",options:["Tous les projets nécessitent les mêmes tests","L'approche, les techniques et les types de tests varient selon le contexte : secteur, criticité, contraintes","Les tests sont toujours les mêmes","Le contexte n'a pas d'importance"],correct:1,explanation:"Un logiciel médical nécessite des tests très rigoureux et documentés. Une app mobile startup peut accepter plus de risques. Le contexte détermine la stratégie de test optimale."},
  {id:402,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'utilisabilité évalue ?",options:["La performance","Dans quelle mesure le système est facile à comprendre, apprendre et utiliser efficacement","La sécurité","La compatibilité"],correct:1,explanation:"L'utilisabilité (usability) évalue : facilité d'apprentissage, efficacité d'utilisation, mémorabilité, satisfaction de l'utilisateur. Souvent testé avec de vrais utilisateurs en sessions d'observation."},
  {id:403,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de portabilité vérifie ?",options:["La vitesse de transfert","La capacité du système à fonctionner dans différents environnements (OS, navigateurs, matériels)","La portabilité des données","La compatibilité réseau"],correct:1,explanation:"La portabilité teste que le logiciel fonctionne correctement sur différents OS, navigateurs, matériels, configurations sans modification substantielle du code."},
  {id:404,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de fiabilité mesure ?",options:["La vitesse","La capacité du système à fonctionner correctement pendant une période donnée dans des conditions données","La sécurité","La portabilité"],correct:1,explanation:"La fiabilité mesure le MTBF (Mean Time Between Failures), la disponibilité, la capacité à récupérer d'une panne. Un système fiable panne rarement et se rétablit vite."},
  {id:405,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de compatibilité vérifie ?",options:["La vitesse","La coexistence du système avec d'autres logiciels/matériels dans un environnement partagé","La sécurité","L'utilisabilité"],correct:1,explanation:"Test de compatibilité : vérifie que le système fonctionne avec d'autres logiciels (navigateurs, OS, bibliothèques), matériels, et ne perturbe pas les autres applications."},
  {id:406,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de performance en charge (load testing) évalue ?",options:["La sécurité","Le comportement du système sous charge normale ou attendue","La portabilité","La compatibilité"],correct:1,explanation:"Load testing : évalue le comportement sous la charge normale prévue (ex: 1000 utilisateurs simultanés). Mesure les temps de réponse, débit, utilisation des ressources sous charge réaliste."},
  {id:407,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de stress vérifie ?",options:["Le stress des testeurs","Le comportement du système au-delà de ses limites normales","La résistance aux attaques","La performance normale"],correct:1,explanation:"Stress testing : pousse le système au-delà de ses capacités normales pour observer comment il se comporte (dégradation gracieuse ? crash ? récupération ?). Identifie le point de rupture."},
  {id:408,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de scalabilité évalue ?",options:["L'échelle graphique","La capacité du système à s'adapter à une augmentation de la charge en ajoutant des ressources","La taille du code","La compatibilité"],correct:1,explanation:"Scalability testing : vérifie que le système peut gérer une montée en charge en ajoutant des ressources (scale-up : plus de puissance, scale-out : plus de serveurs) sans dégradation."},
  {id:409,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de sécurité cherche à identifier ?",options:["Les bugs fonctionnels","Les vulnérabilités qui permettraient un accès non autorisé, une perte de données ou une perturbation","Les problèmes de performance","Les problèmes d'utilisabilité"],correct:1,explanation:"Test de sécurité (OWASP) : identifie les vulnérabilités (injection SQL, XSS, authentification faible, exposition de données sensibles) avant que des attaquants ne les exploitent."},
  {id:410,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de récupération (recovery testing) vérifie ?",options:["La récupération des données perdues","La capacité du système à se remettre d'une panne (crash, coupure réseau) dans les délais attendus","La récupération des testeurs","La récupération du budget"],correct:1,explanation:"Recovery testing simule des pannes (crash serveur, coupure réseau, perte de connexion DB) et vérifie que le système se remet correctement et dans les délais définis par les exigences."},
  {id:411,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre test de charge et test de performance ?",options:["Aucune","Performance est plus large (comprend charge, stress, endurance) ; Load testing est un type spécifique de test de performance","Load testing est plus important","Performance ne mesure pas la charge"],correct:1,explanation:"Test de performance est un terme générique incluant : load testing, stress testing, endurance testing, spike testing, scalability testing. Load testing est l'un des types de performance testing."},
  {id:412,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'endurance (soak testing) évalue ?",options:["L'endurance des testeurs","Le comportement du système sous charge normale pendant une longue durée pour détecter les fuites mémoire","La résistance aux pannes","La durée de vie matérielle"],correct:1,explanation:"Soak/endurance testing : exécute le système sous charge normale pendant de nombreuses heures ou jours. Détecte les fuites mémoire, la dégradation progressive des performances."},
  {id:413,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la finalité du test de régression automatisé ?",options:["Remplacer tous les tests manuels","Exécuter rapidement et fréquemment les tests de régression pour détecter tôt les régressions introduites","Tester uniquement les nouvelles fonctionnalités","Réduire le nombre de testeurs"],correct:1,explanation:"La régression automatisée permet d'exécuter en minutes des centaines de tests à chaque build, donnant un feedback rapide sur les régressions. Rentable pour les suites stables et répétitives."},
  {id:414,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que l'IEEE 829 définit ?",options:["Un langage de programmation","Un standard pour la documentation de test : plan, spécification, rapport","Un standard de sécurité","Un modèle de développement"],correct:1,explanation:"IEEE 829 (maintenant remplacé par ISO/IEC/IEEE 29119) définit un standard pour la documentation de test : structure des plans de test, cas de test, procédures, rapports."},
  {id:415,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test ad hoc se distingue du test exploratoire ?",options:["Aucune différence","Ad hoc : complètement non structuré, sans documentation ; Exploratoire : structuré par des sessions et missions","Ad hoc est meilleur","Exploratoire est moins créatif"],correct:1,explanation:"Test ad hoc : totalement informel, sans plan ni document. Test exploratoire : plus structuré avec des sessions (timeboxed), des missions définies, et de la documentation légère (notes)."},
  {id:416,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'interface graphique (GUI testing) vérifie ?",options:["Le code backend","L'interface utilisateur : navigation, apparence, réactivité, cohérence visuelle, accessibilité","La base de données","Les APIs"],correct:1,explanation:"Le GUI testing vérifie : navigation correcte, éléments UI présents et fonctionnels, cohérence visuelle, messages d'erreur clairs, compatibilité navigateurs, accessibilité."},
  {id:417,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'API vérifie spécifiquement ?",options:["L'interface graphique","Les contrats d'API, les réponses (statut, données, format), la gestion des erreurs et les performances","La base de données","La sécurité réseau"],correct:1,explanation:"Test d'API : vérifie les endpoints (statuts HTTP corrects, format des réponses, données correctes), la gestion des erreurs (codes d'erreur appropriés), l'authentification, les limites de rate."},
  {id:418,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de base de données vérifie ?",options:["L'interface graphique","L'intégrité des données, les contraintes, les procédures stockées, les migrations et les performances des requêtes","Les APIs","La sécurité réseau"],correct:1,explanation:"Test de base de données : intégrité référentielle, contraintes (NOT NULL, UNIQUE), procédures stockées, déclencheurs, performances des requêtes (index), migrations de données."},
  {id:419,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le principe 'les tests montrent la présence de défauts, pas leur absence' implique ?",options:["Les tests sont inutiles","Des tests passants ne garantissent pas l'absence de défauts, seulement que les défauts testés n'ont pas été trouvés","Les tests trouvent tous les défauts","Les défauts n'existent pas si les tests passent"],correct:1,explanation:"Même après des tests intensifs, des défauts peuvent subsister. Les tests réduisent la probabilité de défauts en production mais ne peuvent jamais garantir la perfection du logiciel."},
  {id:420,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de localisation (l10n testing) vérifie ?",options:["La géolocalisation","L'adaptation correcte du logiciel à une langue/culture spécifique : traductions, formats dates/nombres, monnaie","La performance locale","La sécurité locale"],correct:1,explanation:"Test de localisation : traductions correctes et culturellement appropriées, formats locaux (date DD/MM/YYYY, monnaie €, séparateurs), adaptation de l'interface à la langue (RTL pour arabe)."},
  {id:421,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'internationalisation (i18n testing) vérifie ?",options:["La traduction","Que le logiciel peut POTENTIELLEMENT être adapté à n'importe quelle langue sans modification du code principal","La performance internationale","La sécurité internationale"],correct:1,explanation:"i18n testing : vérifie que l'architecture supporte la localisation (séparation du code et des ressources de langue, gestion Unicode, formats configurables) avant de localiser pour un marché."},
  {id:422,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'un défaut de sévérité mineure peut quand même avoir comme impact ?",options:["Aucun impact","Malgré un faible impact technique, il peut être visible pour beaucoup d'utilisateurs ou affecter l'image de marque","Toujours être ignoré","Être immédiatement corrigé"],correct:1,explanation:"Un défaut d'orthographe (sévérité mineure) sur la page d'accueil peut avoir une priorité haute si l'entreprise est sensible à son image. Sévérité ≠ priorité."},
  {id:423,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test d'installation et de déploiement vérifie ?",options:["La qualité du code","Que le logiciel s'installe, se configure et se désinstalle correctement dans les environnements cibles","La performance","La sécurité"],correct:1,explanation:"Test d'installation : processus d'installation (assistant, silencieux), configuration initiale, intégration avec le système, désinstallation propre. Vérifie les scripts de déploiement et migrations."},
  {id:424,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la différence entre test manuel et test automatisé du point de vue ROI ?",options:["Automatisé est toujours meilleur","Manuel : coût faible pour tests ponctuels ; Automatisé : investissement initial élevé mais ROI positif pour tests répétitifs","Manuel est toujours meilleur","Automatisé ne coûte rien"],correct:1,explanation:"Manuel : idéal pour tests exploratoires, ponctuels, UI changeante. Automatisé : rentable pour tests répétitifs (régression), CI/CD. ROI de l'automatisation dépend de la fréquence d'exécution."},
  {id:425,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que la revue de code (code review) est classée comme en termes de type de test ?",options:["Test dynamique","Test statique : examen du code sans l'exécuter","Test de performance","Test de sécurité"],correct:1,explanation:"La revue de code est un test statique : le code est examiné par des humains (ou outils) sans être exécuté. Elle peut détecter des défauts, des violations de standards, et des problèmes de conception."},

  // ─── CH2 : CYCLE DE VIE (fin) ───
  {id:426,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Dans le modèle en V, qu'est-ce que le côté gauche représente ?",options:["Les activités de test","Les activités de développement (exigences, conception, codage)","Les livrables","Les risques"],correct:1,explanation:"Côté gauche du V : activités de développement descendantes (exigences système, conception architecturale, conception détaillée, codage). Côté droit : niveaux de test correspondants ascendants."},
  {id:427,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le Kanban apporte au processus de test ?",options:["Plus de documentation","Visualisation du flux de travail, limitation du WIP (Work In Progress), amélioration continue du débit","Des sprints fixes","Des réunions quotidiennes"],correct:1,explanation:"Kanban : tableau visuel des tâches, limitation du WIP pour réduire le multitâche, flux continu (sans sprints fixes). Adapté aux équipes de support/maintenance avec des demandes imprévisibles."},
  {id:428,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la finalité du test de régression dans le contexte de la livraison continue ?",options:["Tests une fois par trimestre","Filet de sécurité automatisé exécuté à chaque déploiement pour garantir que rien n'est cassé","Tests manuels uniquement","Tests de performance uniquement"],correct:1,explanation:"En CD/CD, la suite de régression automatisée est le filet de sécurité : elle s'exécute automatiquement à chaque commit/déploiement et bloque la livraison si des régressions sont détectées."},
  {id:429,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de charge de microservices doit considérer de particulier ?",options:["Rien de spécifique","L'isolation des services, les pannes en cascade, la résilience (circuit breakers), et les performances end-to-end","Uniquement les performances de chaque service","Uniquement les APIs"],correct:1,explanation:"Microservices : tester chaque service isolément ET les interactions. Problèmes spécifiques : pannes en cascade, overhead réseau, cohérence éventuelle, complexité orchestration."},
  {id:430,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce qu'un test de canary release vérifie ?",options:["Tests d'oiseaux","Déploiement progressif vers un sous-ensemble d'utilisateurs pour valider une nouvelle version avant déploiement total","Test de couleur","Test de performance"],correct:1,explanation:"Canary release : déploie la nouvelle version pour 1-5% des utilisateurs. Si les métriques sont correctes (erreurs, performance), le déploiement s'étend progressivement à 100%."},
  {id:431,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la différence entre test d'intégration et test système en termes de périmètre ?",options:["Aucune","Intégration : interactions entre composants ou systèmes ; Système : comportement complet du système comme un tout","Intégration couvre plus","Système est moins important"],correct:1,explanation:"Test d'intégration : interactions spécifiques entre composants/services. Test système : comportement global du système complet dans un environnement représentatif de la production."},
  {id:432,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test A/B (ou split testing) est principalement utilisé pour ?",options:["Tester deux versions du code","Comparer deux versions d'une fonctionnalité auprès d'utilisateurs réels pour choisir la meilleure","Tester deux équipes","Tester deux bases de données"],correct:1,explanation:"A/B testing : deux groupes d'utilisateurs voient des versions différentes. Les métriques business (taux de conversion, engagement) déterminent quelle version est la meilleure."},
  {id:433,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de chaos (chaos engineering) cherche à valider ?",options:["La résistance au chaos managérial","La résilience du système en injectant des pannes délibérées en production ou quasi-production","La performance","La sécurité"],correct:1,explanation:"Chaos engineering (Chaos Monkey de Netflix) : injecte des pannes délibérées (arrêt de serveurs, latence réseau) pour s'assurer que le système reste disponible malgré les défaillances."},
  {id:434,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la différence entre test de non-régression et test de régression ?",options:["Aucune","Ce sont deux termes pour la même chose : vérifier que les changements n'ont pas dégradé ce qui fonctionnait","Non-régression est plus complet","Régression est automatisé"],correct:1,explanation:"Test de régression et test de non-régression sont synonymes : tous deux vérifient que les fonctionnalités qui fonctionnaient avant les changements continuent de fonctionner correctement."},

  // ─── CH4 : TECHNIQUES (fin) ───
  {id:435,chapter:4,chapterName:"Techniques de conception de tests",question:"Combien de valeurs limite la BVA à 2 valeurs (2-value BVA) génère-t-elle par frontière ?",options:["1 valeur","2 valeurs : valeur à la limite et valeur juste à l'extérieur","3 valeurs","4 valeurs"],correct:1,explanation:"2-value BVA : pour chaque frontière, 2 valeurs : la valeur limite elle-même + la valeur adjacente en dehors de la partition valide. Ex: limite à 10 → tester 10 et 11."},
  {id:436,chapter:4,chapterName:"Techniques de conception de tests",question:"Combien de valeurs la BVA à 3 valeurs (3-value BVA) génère-t-elle par frontière ?",options:["2 valeurs","3 valeurs : valeur juste en dessous, valeur limite, valeur juste au-dessus","4 valeurs","1 valeur"],correct:1,explanation:"3-value BVA : pour chaque frontière, 3 valeurs : valeur juste en dessous (limite-1), valeur limite exacte, valeur juste au-dessus (limite+1). Utilisé pour les normes de sécurité élevée."},
  {id:437,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans la table de décision, qu'est-ce qu'une 'règle' (rule) ?",options:["Une règle de gestion","Une colonne représentant une combinaison unique de conditions et les actions correspondantes","Une contrainte de test","Une ligne de la table"],correct:1,explanation:"Dans une table de décision, chaque colonne = une règle = une combinaison de conditions (Y/N/-) produisant des actions spécifiques. Le nombre de règles = 2^n (conditions booléennes)."},
  {id:438,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la notation '-' (tiret) dans une condition de table de décision signifie ?",options:["Condition fausse","La valeur de cette condition n'importe pas (don't care) pour cette règle","Condition vraie","Condition inconnue"],correct:1,explanation:"'-' (don't care) : la valeur de cette condition n'influence pas les actions pour cette règle. Permet de simplifier la table en réduisant les colonnes nécessaires."},
  {id:439,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans le test de transition d'état, qu'est-ce qu'un test de séquence N-switch teste ?",options:["N transitions isolées","Des séquences de N transitions consécutives pour détecter des défauts liés aux interactions entre états","N états différents","N entrées différentes"],correct:1,explanation:"Test N-switch : teste des séquences de N transitions. 0-switch : chaque transition. 1-switch : chaque paire de transitions consécutives. Augmente la couverture des interactions d'états."},
  {id:440,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test orthogonal (OAT) permet ?",options:["Tester perpendiculairement","Couvrir toutes les paires de paramètres avec le minimum de cas de test grâce à des arrays orthogonaux","Tester à angle droit","Des tests mathématiques"],correct:1,explanation:"OAT utilise des arrays orthogonaux statistiques pour sélectionner un sous-ensemble de combinaisons qui garantit que toutes les paires (ou triplets) sont couvertes avec le minimum de tests."},
  {id:441,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de frontière de décision (decision boundary) est utilisé pour ?",options:["Tester les limites physiques","Tester les points de frontière dans les algorithmes de classification/ML où la décision change","Tester les décisions managériales","Tester les frontières du code"],correct:1,explanation:"Decision boundary testing : pour les algorithmes ML/classification, teste les valeurs aux frontières où la prédiction change de classe. Variante de la BVA pour les systèmes d'IA."},
  {id:442,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique 'experienced-based testing' (test basé sur l'expérience) regroupe ?",options:["Tests par des seniors uniquement","Error guessing, test exploratoire, checklist-based testing : techniques utilisant l'expérience et l'intuition","Tests documentés uniquement","Tests automatisés uniquement"],correct:1,explanation:"Techniques basées sur l'expérience : error guessing (anticiper les erreurs), test exploratoire (exploration libre guidée), checklist-based testing (listes d'aspects à vérifier)."},
  {id:443,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans la partition d'équivalence, que se passe-t-il si une valeur d'une partition valide déclenche un défaut ?",options:["Toute la partition est suspecte","On suppose que d'autres valeurs de la même partition peuvent aussi déclencher ce type de défaut","Seule cette valeur est défectueuse","La partition est invalide"],correct:1,explanation:"La partition d'équivalence assume que les valeurs d'une même partition se comportent de façon similaire. Si l'une déclenche un défaut, les autres de la même partition pourraient aussi."},
  {id:444,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la couverture minimale recommandée pour la technique de partitionnement en classes d'équivalence ?",options:["Aucune couverture","Au moins une valeur par partition valide ET par partition invalide","Toutes les valeurs","Uniquement les valeurs nominales"],correct:1,explanation:"Couverture minimale EP : tester au moins une valeur représentative de chaque partition valide ET au moins une valeur de chaque partition invalide pour s'assurer que le système rejette correctement."},
  {id:445,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce qu'un arbre de classification (classification tree) permet ?",options:["Classer les défauts","Structurer et visualiser les partitions d'équivalence de façon hiérarchique pour concevoir des tests combinatoires","Classer les exigences","Structurer l'équipe de test"],correct:1,explanation:"L'arbre de classification organise visuellement les classifications (dimensions de test) en arbre hiérarchique. Les feuilles sont des classes d'équivalence, combinées pour former des cas de test."},

  // ─── CH5 : GESTION (fin) ───
  {id:446,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'analyse d'impact des changements (change impact analysis) détermine ?",options:["Le coût des changements","Quelles parties du système sont affectées par un changement et quels tests doivent être re-exécutés","Qui a fait les changements","Quand les changements seront livrés"],correct:1,explanation:"L'analyse d'impact identifie les composants affectés par un changement (code, données, interfaces) et détermine quels cas de test de régression doivent être exécutés en priorité."},
  {id:447,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre test manager et lead testeur ?",options:["Aucune","Manager : responsabilité organisationnelle et planification ; Lead : responsabilité technique et encadrement de l'équipe de test","Manager est meilleur","Lead est plus technique uniquement"],correct:1,explanation:"Test manager : plan, budget, risques, reporting aux parties prenantes, coordination globale. Test lead : encadrement technique de l'équipe, revue du testware, support aux testeurs."},
  {id:448,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la finalité du rapport de défaut (bug report) ?",options:["Punir les développeurs","Documenter les informations nécessaires pour reproduire, analyser et corriger le défaut","Évaluer les testeurs","Calculer les métriques"],correct:1,explanation:"Un bon rapport de défaut contient : ID, titre descriptif, étapes de reproduction, résultat réel, résultat attendu, sévérité, priorité, environnement, pièces jointes. Permet la correction rapide."},
  {id:449,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la priorisation des tests basée sur les risques requiert comme première étape ?",options:["Exécuter les tests","Identifier et évaluer les risques qualité potentiels avant de concevoir ou sélectionner les tests","Automatiser les tests","Écrire les cas de test"],correct:1,explanation:"Première étape : identifier les risques qualité (que peut-il mal se passer ?), les évaluer (probabilité × impact), puis concevoir/prioriser les tests vers les risques les plus élevés."},
  {id:450,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un testware doit être pour être réutilisable ?",options:["Très long","Modulaire, bien documenté, indépendant des données, avec une traçabilité vers les exigences","Automatisé uniquement","Sans documentation"],correct:1,explanation:"Testware réutilisable : cas de test modulaires, données de test séparées du script, documentation claire, traçabilité, indépendance vis-à-vis d'une version spécifique du système."},
  {id:451,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la clôture du test (test closure) implique ?",options:["Arrêter les tests","Finaliser le rapport de synthèse, archiver le testware, analyser les leçons apprises, célébrer les succès","Supprimer les cas de test","Fermer les défauts"],correct:1,explanation:"Clôture du test : vérifier les critères de sortie atteints, rédiger le rapport final, archiver le testware réutilisable, conduire une rétrospective (leçons apprises), clôturer les incidents."},
  {id:452,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre revue informelle et revue formelle du point de vue de la documentation ?",options:["Aucune","Informelle : peu ou pas de documentation ; Formelle : documentation complète (critères d'entrée/sortie, anomalies, métriques)","Informelle est mieux documentée","Formelle ne documente pas"],correct:1,explanation:"Revue informelle : feedback verbal, peu de traces. Revue formelle (walkthrough, inspection) : plan documenté, critères d'entrée/sortie, liste d'anomalies, métriques, rapport de sortie."},
  {id:453,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la matrice de risque (risk matrix) représente ?",options:["La liste des testeurs","Un outil visuel croisant probabilité et impact pour évaluer et prioriser les risques","Les matrices de test","La structure organisationnelle"],correct:1,explanation:"La matrice de risque croise probabilité (1-5) et impact (1-5) pour calculer un score de risque. Les zones rouge/orange/vert guident la priorisation des tests selon l'exposition au risque."},

  // ─── CH6 : OUTILS (fin) ───
  {id:454,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que Postman ou Insomnia permettent de faire ?",options:["Tester l'interface graphique","Tester et documenter les APIs REST/GraphQL : envoyer des requêtes, valider les réponses, créer des collections de tests","Tester les performances","Analyser le code"],correct:1,explanation:"Postman/Insomnia : outils de test d'API permettant d'envoyer des requêtes HTTP (GET, POST, PUT, DELETE), valider les réponses (statut, body, headers), et automatiser des suites de tests API."},
  {id:455,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que GitHub Actions ou GitLab CI permettent dans le contexte des tests ?",options:["Gérer le code source uniquement","Automatiser les pipelines CI/CD : déclencher des tests, rapporter les résultats, et contrôler les déploiements","Écrire les tests","Gérer les défauts"],correct:1,explanation:"GitHub Actions/GitLab CI : automatisent les pipelines (build, test, deploy). Les tests s'exécutent automatiquement à chaque push/PR, les résultats sont rapportés et les déploiements bloqués si les tests échouent."},
  {id:456,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil de test basé sur les données (data-driven testing) permet ?",options:["Tester des bases de données","Exécuter le même cas de test avec différents jeux de données (paramétrisés), augmentant la couverture sans dupliquer les scripts","Générer des données","Analyser des données"],correct:1,explanation:"Data-driven testing : un seul script de test lit des données externes (CSV, Excel, BDD) et s'exécute avec chaque ligne de données. Augmente la couverture sans multiplier les scripts."},
  {id:457,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que le model-based testing (MBT) utilise ?",options:["Des modèles 3D","Des modèles formels du comportement du système pour générer automatiquement des cas de test","Des modèles de gestion de projet","Des modèles de risque"],correct:1,explanation:"MBT : crée un modèle formel du comportement attendu (machine d'état, diagramme de séquence) et utilise des outils pour générer automatiquement des cas de test exhaustifs depuis ce modèle."},
  {id:458,chapter:6,chapterName:"Outils de test",question:"Quelle est la finalité d'un outil de gestion des environnements de test ?",options:["Remplacer les environnements","Provisionner, configurer et gérer les environnements de test (VMs, conteneurs) de façon reproductible","Supprimer les environnements","Surveiller la production"],correct:1,explanation:"Outils (Docker, Kubernetes, Terraform, Vagrant) : provisionner des environnements de test reproductibles à la demande, les configurer, les détruire après les tests. Infrastructure as Code."},
  {id:459,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que le test de fuzz (fuzzing) cherche particulièrement à trouver ?",options:["Des erreurs logiques","Des crashes, exceptions non gérées, dépassements de tampon et vulnérabilités de sécurité via des entrées malformées","Des erreurs de performance","Des erreurs d'interface"],correct:1,explanation:"Fuzzing : génère des entrées aléatoires, malformées ou inattendues pour provoquer des crashes, des exceptions non gérées, des buffer overflows. Particulièrement efficace pour la sécurité."},
  {id:460,chapter:6,chapterName:"Outils de test",question:"Quelle est la différence entre SAST et DAST dans les outils de sécurité ?",options:["Aucune","SAST : analyse statique du code source ; DAST : test dynamique de l'application en cours d'exécution","SAST est plus récent","DAST analyse le code"],correct:1,explanation:"SAST (Static Application Security Testing) : analyse le code source sans l'exécuter. DAST (Dynamic) : teste l'application en cours d'exécution en simulant des attaques. Complémentaires."},

  // ─── QUESTIONS COMPLÉMENTAIRES TOUS CHAPITRES ───
  {id:461,chapter:1,chapterName:"Fondamentaux des tests",question:"Quelle est la principale raison pour laquelle les tests ne peuvent pas prouver l'absence de défauts ?",options:["Les testeurs ne sont pas assez qualifiés","Il est impossible de tester toutes les combinaisons d'entrées, états et environnements possibles","Les outils sont insuffisants","Le temps est toujours insuffisant"],correct:1,explanation:"L'espace des tests possibles est infini. Même avec des tests exhaustifs de toutes les entrées connues, des défauts peuvent exister dans des combinaisons non testées ou dans des interactions imprévues."},
  {id:462,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que signifie 'les tests contribuent à la qualité' ?",options:["Les tests créent la qualité","Les tests mesurent et révèlent l'état de qualité, permettant des corrections qui améliorent effectivement la qualité","Les tests remplacent la qualité","Les tests sont la qualité"],correct:1,explanation:"Les tests ne créent pas la qualité mais révèlent les écarts. C'est la correction des défauts trouvés qui améliore la qualité. Les tests sont un outil de mesure et de feedback, pas de création."},
  {id:463,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la pratique clé du TDD (Test-Driven Development) ?",options:["Écrire les tests après le code","Écrire un test qui échoue AVANT d'écrire le code de production, puis écrire le code minimum pour le faire passer","Tester uniquement les cas nominaux","Automatiser tous les tests"],correct:1,explanation:"Cycle TDD : Red (écrire un test qui échoue), Green (écrire le code minimum pour le faire passer), Refactor (améliorer le code sans casser les tests). Favorise une conception testable."},
  {id:464,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Dans DevOps, que signifie 'shift-right' (par opposition à 'shift-left') ?",options:["Déplacer les tests à droite du bureau","Réaliser certains tests en production (monitoring, canary, feature flags, A/B testing)","Retarder les tests","Supprimer les tests en développement"],correct:1,explanation:"Shift-right : compléter les tests en production avec du monitoring, des canary releases, des feature flags. Permet de tester dans les conditions réelles avec de vrais utilisateurs."},
  {id:465,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que l'outil Checkstyle ou ESLint vérifie ?",options:["Les performances","La conformité du code aux conventions de style et coding standards définis","La couverture de tests","Les vulnérabilités de sécurité"],correct:1,explanation:"Checkstyle (Java), ESLint (JavaScript), Pylint (Python) : vérifient la conformité du code aux standards de style (indentation, nommage, structure). Automatisent l'application des coding conventions."},
  {id:466,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que la revue en amont (upstream review) des exigences prévient ?",options:["Des problèmes de performance","La propagation d'exigences incorrectes ou ambiguës dans toutes les phases suivantes du développement","Des problèmes de sécurité","Des problèmes de déploiement"],correct:1,explanation:"Revoir les exigences tôt prévient l'effet de propagation : une exigence ambiguë devient une mauvaise conception, puis du mauvais code, puis des tests incorrects. Corriger l'exigence coûte beaucoup moins cher."},
  {id:467,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre la couverture de branches et la couverture de décisions ?",options:["Aucune différence","Branch coverage et decision coverage sont équivalents : chaque résultat d'une décision (true/false) doit être testé","Branch est plus fort","Decision est plus fort"],correct:1,explanation:"Branch coverage et decision coverage sont souvent considérés équivalents : chaque branche sortant d'une décision (y compris true/false) doit être exercée. Les deux assurent que toutes les branches sont testées."},
  {id:468,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans la partition d'équivalence, comment traiter les partitions multidimensionnelles ?",options:["On les ignore","Chaque dimension crée ses propres partitions indépendantes, combinées selon les besoins","On combine toujours toutes les dimensions","On teste une dimension à la fois uniquement"],correct:1,explanation:"Partitions multidimensionnelles : chaque paramètre a ses propres partitions. Selon l'approche, on peut tester chaque dimension indépendamment (less coverage) ou combiner (more coverage, plus de tests)."},
  {id:469,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test de syntaxe (syntax testing) vérifie ?",options:["La grammaire des exigences","Que le système accepte correctement les entrées valides et rejette les entrées invalides selon une grammaire définie","La syntaxe SQL","La syntaxe du code"],correct:1,explanation:"Syntax testing : basée sur une grammaire formelle (BNF) définissant les entrées valides/invalides. Génère des tests pour les entrées conformes ET non-conformes à la grammaire."},
  {id:470,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la méthode de planning poker permet d'estimer ?",options:["La durée des réunions","L'effort des user stories en Agile via le consensus de l'équipe en utilisant des cartes de Fibonacci","Le nombre de défauts","Le budget total"],correct:1,explanation:"Planning poker : chaque membre de l'équipe vote simultanément sur l'effort d'une user story (points de la suite de Fibonacci). Discussion si désaccord, nouveau vote. Exploite l'intelligence collective."},
  {id:471,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le taux de défauts (defect rate) mesure ?",options:["La vitesse de correction","Le nombre de défauts par unité de mesure (fonctionnalité, kloc, test) sur une période donnée","Le nombre de testeurs","La durée des tests"],correct:1,explanation:"Defect rate = défauts / unité (fonctionnalité, KLOC de code, cas de test). Permet de comparer la qualité entre projets, identifier les modules à fort taux de défauts, et suivre les tendances."},
  {id:472,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la courbe de fiabilité du logiciel (reliability growth curve) représente ?",options:["La croissance de l'équipe","La tendance de réduction du taux de défauts au fil des tests et corrections","La courbe d'apprentissage","La croissance du budget"],correct:1,explanation:"Reliability growth curve : représente graphiquement comment le taux de défauts diminue au fil du temps à mesure que les défauts sont détectés et corrigés. Utilisée pour prédire quand le logiciel sera 'assez fiable'."},
  {id:473,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que l'outil Allure ou TestNG permet de générer ?",options:["Du code de test","Des rapports de test détaillés et visuels avec statistiques, tendances et traces d'exécution","Des cas de test","Des données de test"],correct:1,explanation:"Allure, TestNG, ExtentReports : génèrent des rapports de test riches et visuels incluant : statistiques de réussite/échec, durées d'exécution, captures d'écran, logs, tendances sur plusieurs exécutions."},
  {id:474,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que BrowserStack ou Sauce Labs permettent ?",options:["Développer des applications","Tester les applications web sur des centaines de vrais navigateurs, OS et appareils mobiles dans le cloud","Héberger des applications","Analyser le code"],correct:1,explanation:"BrowserStack, Sauce Labs : plateformes cloud de test cross-browser/cross-device permettant d'exécuter des tests sur de vrais appareils et navigateurs sans avoir à maintenir une ferme de test locale."},
  {id:475,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de documentation vérifie ?",options:["La grammaire","Que les manuels utilisateurs, guides d'installation et aides en ligne sont corrects, complets et cohérents avec le système","La mise en page","La traduction uniquement"],correct:1,explanation:"Test de documentation : vérifie que la documentation reflète fidèlement le comportement réel du système, que les procédures sont correctes, les exemples fonctionnels, et l'aide contextuelle pertinente."},
  {id:476,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de migration de données vérifie ?",options:["La vitesse de migration","Que les données sont correctement transférées d'un ancien système vers un nouveau sans perte ni corruption","La migration des testeurs","La migration du code"],correct:1,explanation:"Test de migration : vérifie la complétude (toutes les données migrées), l'exactitude (données correctement transformées/mappées), l'intégrité (aucune corruption), et les performances de la migration."},
  {id:477,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce qu'un défaut 'majeur' trouvé lors d'une inspection signifie par rapport à un défaut 'mineur' ?",options:["Majeur est toujours bloquant","Majeur : impacte significativement la compréhension ou le fonctionnement ; Mineur : problème de style ou erreur mineure sans impact fonctionnel","Mineur est ignoré","Majeur est toujours corrigé immédiatement"],correct:1,explanation:"Classification des défauts de revue : Majeur = erreur significative impactant la fonctionnalité ou la compréhension. Mineur = problème de style, typo, suggestion d'amélioration. Les majeurs sont prioritaires."},
  {id:478,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de couple (pair testing) est ?",options:["Tests par deux personnes du même poste","Deux testeurs (ou testeur + développeur) travaillent ensemble sur le même test, partageant leur expertise","Tests de deux fonctionnalités","Tests de deux versions"],correct:1,explanation:"Pair testing : deux personnes testent ensemble, souvent en combinant les perspectives (testeur + développeur, ou testeur expérimenté + junior). Favorise le partage de connaissances et améliore la qualité."},
  {id:479,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion de la dette technique impacte sur les tests ?",options:["Aucun impact","Une dette technique élevée rend le code plus difficile à tester, augmente les risques de régression et alourdit l'effort de maintenance des tests","Réduit l'effort de test","Améliore la couverture"],correct:1,explanation:"Dette technique (code complexe, sans tests, mal structuré) : augmente la difficulté à écrire des tests, augmente les risques de régressions lors des changements, et alourdit la maintenance du testware."},
  {id:480,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce qu'un outil d'intégration comme TestLink intégré à JIRA permet ?",options:["Remplacer JIRA","Lier les cas de test aux user stories/bugs JIRA pour la traçabilité complète entre tests et exigences/défauts","Remplacer TestLink","Générer du code"],correct:1,explanation:"Intégration TestLink-JIRA (ou Xray-JIRA) : traçabilité bidirectionnelle entre cas de test et tickets JIRA. Automatise la création de défauts JIRA depuis les échecs de test, et mesure la couverture par user story."},
  {id:481,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de résilience vérifie ?",options:["La résistance physique","La capacité du système à maintenir un niveau acceptable de fonctionnement face aux pannes partielles","La performance maximale","La sécurité des données"],correct:1,explanation:"Test de résilience : vérifie que le système continue de fonctionner (éventuellement en mode dégradé) quand des composants tombent en panne. Inclut le basculement, la récupération automatique."},
  {id:482,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de charge de pic (spike testing) évalue ?",options:["La charge normale","Le comportement du système face à une augmentation soudaine et drastique de la charge","La charge progressive","La charge minimale"],correct:1,explanation:"Spike testing : simule des pics soudains de charge (ex: flash sale, événement viral). Évalue si le système peut absorber les pics, se dégrader gracieusement, et se rétablir après le pic."},
  {id:483,chapter:3,chapterName:"Tests statiques",question:"Quelle est la finalité de la revue de plan de test ?",options:["Approuver le budget","Vérifier que le plan de test est complet, réaliste, couvre les risques et est aligné avec les objectifs du projet","Valider les cas de test","Approuver les testeurs"],correct:1,explanation:"Revue du plan de test : vérifier la complétude (objectifs, périmètre, stratégie), la réalisme (planning, ressources), la couverture des risques, et l'alignement avec les objectifs business."},
  {id:484,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique 'boundary value analysis' appliquée à un champ de texte de 5-50 caractères génère comme valeurs ?",options:["Uniquement 5 et 50","4, 5, 50, 51 (BVA 2 valeurs) ou 4, 5, 6, 49, 50, 51 (BVA 3 valeurs)","Uniquement les valeurs extrêmes","Toutes les valeurs de 1 à 100"],correct:1,explanation:"Pour [5-50] en BVA 2 valeurs : 4 (invalide en dessous), 5 (limite inf), 50 (limite sup), 51 (invalide au-dessus). BVA 3 valeurs ajoute : 6 (valide après limite inf), 49 (valide avant limite sup)."},
  {id:485,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la revue de la stratégie de test doit aligner ?",options:["Uniquement les techniques","Les objectifs de test, les niveaux et types de test, les techniques, les critères et les ressources avec les risques et objectifs du projet","Uniquement les ressources","Uniquement le planning"],correct:1,explanation:"La stratégie de test aligne : objectifs (ce qu'on teste et pourquoi), niveaux (TC/TI/TS/TA), types (fonctionnel/non-fonctionnel), techniques, critères d'entrée/sortie, avec les risques et contraintes du projet."},
  {id:486,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que Playwright offre de spécifique par rapport à Selenium ?",options:["Rien de particulier","API moderne, support natif multi-navigateurs (Chrome, Firefox, Safari), isolation des contextes de navigation et auto-wait","Playwright ne supporte pas Firefox","Playwright est plus ancien"],correct:1,explanation:"Playwright (Microsoft) : plus moderne que Selenium, supporte nativement Chrome/Firefox/Safari/Edge, contextes de navigation isolés, auto-wait natif, interception réseau, screenshots/vidéos de débogage."},
  {id:487,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de conformité RGPD vérifie ?",options:["La vitesse du traitement des données","Que le système respecte les exigences du Règlement Général sur la Protection des Données (consentement, droit à l'oubli, portabilité)","La sécurité réseau","La performance des bases de données"],correct:1,explanation:"Test RGPD : vérifie consentement explicite, droit à l'accès/correction/suppression, portabilité des données, minimisation des données collectées, chiffrement, et procédures de notification de violations."},
  {id:488,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la finalité du test de déploiement (deployment testing) ?",options:["Tester avant le déploiement","Vérifier que le processus de déploiement lui-même fonctionne correctement dans l'environnement cible","Tester après le déploiement uniquement","Tester la documentation de déploiement"],correct:1,explanation:"Deployment testing : vérifie que les scripts de déploiement, migrations de base de données, configurations, et procédures de rollback fonctionnent correctement. Exécuté en environnement de staging d'abord."},
  {id:489,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique 'combinatorial testing' cherche à optimiser ?",options:["La vitesse des tests","Trouver le minimum de cas de test couvrant le maximum de combinaisons d'entrées selon le critère choisi (paires, triplets)","La documentation","L'automatisation"],correct:1,explanation:"Combinatorial testing : trouver le jeu minimal de cas de test couvrant toutes les paires (ou triplets) de paramètres. Basé sur des arrays orthogonaux ou des algorithmes de covering arrays."},
  {id:490,chapter:3,chapterName:"Tests statiques",question:"Qu'est-ce que le peer programming (programmation en binôme) a en commun avec les revues ?",options:["Rien","C'est une forme de revue statique continue : le code est révisé en temps réel par le co-programmeur pendant l'écriture","Les deux sont formels","Les deux utilisent des outils"],correct:1,explanation:"Pair programming (XP) : deux développeurs, un 'driver' écrit le code, un 'navigator' révise en temps réel. C'est une revue statique permanente intégrée au développement, réduisant les défauts dès l'écriture."},
  {id:491,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le suivi de la couverture des exigences montre ?",options:["Combien d'exigences ont été écrites","Quelles exigences ont des cas de test associés et lesquelles n'en ont pas, révélant les lacunes de couverture","Le nombre de tests exécutés","Le budget consommé"],correct:1,explanation:"Couverture des exigences = (exigences avec au moins un test / total exigences) × 100. Une faible couverture révèle des zones du système non testées et des risques potentiels."},
  {id:492,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que l'outil k6 est principalement utilisé pour ?",options:["Tests fonctionnels","Tests de performance et de charge scriptés en JavaScript, optimisés pour les pipelines CI/CD","Analyse statique","Gestion des défauts"],correct:1,explanation:"k6 (Grafana) : outil open-source de tests de performance codé en JavaScript. Très adapté aux pipelines CI/CD, léger, avec des métriques riches (p95, p99, throughput) et des intégrations cloud."},
  {id:493,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce que le test de mise à niveau (upgrade testing) vérifie ?",options:["La mise à niveau des testeurs","Que la mise à niveau vers une nouvelle version préserve les données, configurations et fonctionnalités existantes","La mise à niveau matérielle","La mise à niveau réseau"],correct:1,explanation:"Upgrade testing : vérifie que la mise à niveau (ex: v1.0 → v2.0) préserve les données existantes, que les configurations sont migrées, que les fonctionnalités continues fonctionnent, et que le downgrade est possible."},
  {id:494,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Quelle est la finalité des tests de réception en usine (FAT - Factory Acceptance Testing) ?",options:["Accepter les usines","Vérifier que le système livré par le fournisseur répond aux exigences avant installation sur site client","Tester en production","Tester la performance"],correct:1,explanation:"FAT : tests d'acceptation réalisés chez le fournisseur avant livraison. Vérifie la conformité aux spécifications avant l'installation sur le site client. Réduit les problèmes de démarrage."},
  {id:495,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique de conception choisir pour tester les règles de calcul d'une prime d'assurance avec 5 conditions ?",options:["Partitionnement uniquement","Table de décision : modélise les 32 combinaisons (2^5) de façon structurée et systématique","Test exploratoire","Couverture de code"],correct:1,explanation:"Avec 5 conditions booléennes → 2^5 = 32 combinaisons. La table de décision est idéale pour modéliser et tester systématiquement toutes les règles de gestion complexes avec de nombreuses conditions."},
  {id:496,chapter:3,chapterName:"Tests statiques",question:"Quelle est la différence entre revue informelle et audit dans le contexte des revues ?",options:["Aucune","Revue informelle : interne, par les pairs ; Audit : examen indépendant et formel par des parties externes, souvent pour conformité","Audit est moins rigoureux","Revue informelle est plus documentée"],correct:1,explanation:"Audit : examen indépendant par des auditeurs externes (ou équipe interne indépendante) pour vérifier la conformité à des standards, processus ou réglementations. Plus formel et indépendant qu'une revue."},
  {id:497,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le test manager doit faire face à un manque de ressources en cours de test ?",options:["Arrêter les tests","Réévaluer les risques, négocier les priorités avec les parties prenantes, et adapter la stratégie (réduire périmètre, prioriser)","Exécuter tous les tests quand même","Ignorer le problème"],correct:1,explanation:"Face aux contraintes : réévaluer les risques, identifier les tests les plus critiques, négocier avec les parties prenantes pour ajuster le périmètre ou les délais, et documenter les risques résiduels."},
  {id:498,chapter:6,chapterName:"Outils de test",question:"Qu'est-ce que l'outil Gatling offre de spécifique pour les tests de performance ?",options:["Tests fonctionnels uniquement","Simulation haute performance codée en Scala/Java, rapports HTML détaillés avec percentiles, et conception pour les pipelines CI/CD","Tests d'interface uniquement","Analyse statique"],correct:1,explanation:"Gatling : framework de test de charge asynchrone en Scala (DSL Java aussi), conçu pour haute performance, rapports HTML interactifs avec P50/P95/P99, et intégration CI/CD native."},
  {id:499,chapter:1,chapterName:"Fondamentaux des tests",question:"Qu'est-ce qu'une erreur humaine (error/mistake) dans la chaîne error→fault→failure ?",options:["Un bug dans le code","L'action humaine à l'origine d'un défaut : mauvaise compréhension, inattention, manque de compétence","Le comportement incorrect du système","Une défaillance matérielle"],correct:1,explanation:"Chaîne causale : Error (mistake humaine) → Fault/Defect (défaut dans le code/document) → Failure (comportement incorrect observable). L'analyse des causes premières remonte aux erreurs humaines."},
  {id:500,chapter:2,chapterName:"Tests et cycle de vie du logiciel",question:"Qu'est-ce que le test de scalabilité horizontale vérifie ?",options:["La mise à l'échelle verticale","Que le système maintient ses performances lors de l'ajout de serveurs/nœuds supplémentaires (scale-out)","La performance d'un seul serveur","La scalabilité du code"],correct:1,explanation:"Scalabilité horizontale (scale-out) : ajouter des serveurs/instances supplémentaires. Le test vérifie que les performances (temps de réponse, débit) s'améliorent proportionnellement avec chaque nœud ajouté."},

  // ─── CH4 : TECHNIQUES DE TEST (renforcement) ───
  {id:501,chapter:4,chapterName:"Techniques de conception de tests",question:"Pour une entrée 'âge' valide entre 18 et 65 ans, combien de partitions d'équivalence existe-t-il au minimum ?",options:["1","3 : moins de 18 (invalide), 18-65 (valide), plus de 65 (invalide)","2","4"],correct:1,explanation:"3 partitions minimum : [<18] invalide, [18-65] valide, [>65] invalide. On teste une valeur représentative de chaque partition, plus les valeurs limites si on applique BVA."},
  {id:502,chapter:4,chapterName:"Techniques de conception de tests",question:"Un système accepte des commandes de 1 à 99 articles. Quelles valeurs BVA 2-valeurs tester ?",options:["0, 1, 99, 100","Uniquement 1 et 99","50 uniquement","Toutes les valeurs de 1 à 99"],correct:0,explanation:"BVA 2-valeurs pour [1-99] : 0 (invalide, juste sous limite inf), 1 (limite inf valide), 99 (limite sup valide), 100 (invalide, juste au-dessus limite sup). 4 valeurs au total."},
  {id:503,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre couverture MC/DC et condition coverage standard ?",options:["Aucune","MC/DC exige que chaque condition ait une influence indépendante sur la décision ; condition coverage exige juste true et false pour chaque condition","MC/DC est moins rigoureux","Condition coverage est plus fort"],correct:1,explanation:"MC/DC (Modified Condition/Decision Coverage) est plus fort : prouve que chaque condition influence INDÉPENDAMMENT la décision. Condition coverage se contente de tester true/false pour chaque condition."},
  {id:504,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans une table de décision avec 4 conditions booléennes, combien de règles au maximum ?",options:["4","8","16","32"],correct:2,explanation:"4 conditions booléennes → 2^4 = 16 combinaisons possibles. Chaque colonne de la table représente une règle (combinaison unique de conditions). On peut réduire via les 'don't care'."},
  {id:505,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la couverture 'tous les chemins' (path coverage) garantit que la couverture de branches ne garantit pas ?",options:["Rien de plus","Que chaque chemin COMPLET (combinaison de branches depuis l'entrée jusqu'à la sortie) est testé, pas juste chaque branche isolément","Que toutes les lignes sont exécutées","Que tous les états sont testés"],correct:1,explanation:"Branch coverage teste chaque branche individuellement. Path coverage teste chaque combinaison complète de branches (chemin de début à fin). Une boucle peut créer un nombre infini de chemins."},
  {id:506,chapter:4,chapterName:"Techniques de conception de tests",question:"Pour tester un menu déroulant avec les options A, B, C, D, quelle technique utiliser ?",options:["BVA","Partitionnement en classes d'équivalence : chaque option est une partition valide, plus une sélection invalide","Table de décision","Transition d'états"],correct:1,explanation:"Chaque option (A, B, C, D) est une partition d'équivalence valide. On teste chaque option (cas nominaux) et éventuellement une valeur invalide (hors liste). EP est la technique adaptée."},
  {id:507,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce qu'un chemin infaisable (infeasible path) dans le test boîte blanche ?",options:["Un chemin trop long","Un chemin logiquement impossible à atteindre à l'exécution, même s'il apparaît dans le code","Un chemin non testé","Un chemin trop court"],correct:1,explanation:"Chemin infaisable : existe dans la structure du code mais ne peut jamais être exécuté (conditions contradictoires). Ex: if (x>5) { if (x<3) {...} } — le bloc intérieur est infaisable."},
  {id:508,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique est la plus appropriée pour tester un distributeur automatique avec états Idle/Sélection/Paiement/Livraison ?",options:["BVA","Partitionnement","Test de transition d'état : modélise les états et transitions du distributeur","Table de décision"],correct:2,explanation:"Un distributeur a des états distincts et des transitions déclenchées par des événements (sélection article, insertion monnaie, annulation). La transition d'état modélise parfaitement ce comportement."},
  {id:509,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la finalité de la couverture de flux de données (data flow coverage) ?",options:["Couvrir les flux réseau","S'assurer que chaque variable est testée depuis sa définition jusqu'à son utilisation (def-use pairs)","Couvrir les branches","Couvrir les chemins"],correct:1,explanation:"Data flow coverage trace les paires définition-utilisation (def-use) des variables. Vérifie que les variables sont correctement définies avant d'être utilisées et que chaque utilisation est testée."},
  {id:510,chapter:4,chapterName:"Techniques de conception de tests",question:"Un formulaire a 3 champs obligatoires (Nom, Email, Téléphone). Quelle technique modélise le mieux les cas où un ou plusieurs champs sont vides ?",options:["BVA","Table de décision avec 3 conditions (champ renseigné/vide) et actions correspondantes","Transition d'état","Partitionnement uniquement"],correct:1,explanation:"Table de décision : 3 conditions (Nom vide/renseigné, Email vide/renseigné, Téléphone vide/renseigné) → 2^3=8 règles. Modélise les messages d'erreur attendus pour chaque combinaison."},
  {id:511,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de mutation (mutation testing) évalue concrètement dans les cas de test ?",options:["La vitesse des tests","L'efficacité des assertions : si un mutant survit (test ne détecte pas le changement), l'assertion est trop faible","La couverture de code","La performance"],correct:1,explanation:"Un mutant survivant signifie que les tests ne détectent pas ce changement → les assertions sont insuffisantes. Un bon taux de kill (mutants tués) indique des tests bien écrits avec des assertions précises."},
  {id:512,chapter:4,chapterName:"Techniques de conception de tests",question:"Quel est l'avantage principal du test pairwise par rapport au test exhaustif ?",options:["Moins de qualité","Réduit drastiquement le nombre de tests (souvent de 70-90%) tout en maintenant une couverture élevée des interactions entre paires de paramètres","Plus de tests","Plus de documentation"],correct:1,explanation:"Ex: 10 paramètres avec 3 valeurs chacun → 3^10 = 59 049 tests exhaustifs vs ~30 tests pairwise. Les études montrent que ~70% des défauts sont détectables avec la couverture des paires."},
  {id:513,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique utiliser pour dériver des tests d'une spécification formelle en notation Z ou B ?",options:["Test exploratoire","Techniques de test formelles basées sur des spécifications mathématiques pour générer des tests prouvablement corrects","Table de décision","BVA uniquement"],correct:1,explanation:"Spécifications formelles (Z, B, Alloy) permettent de dériver des tests mathématiquement. Utile pour les systèmes critiques (avionique, médical) où la rigueur formelle est requise."},
  {id:514,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par cas d'utilisation permet de dériver par rapport aux user stories ?",options:["Les mêmes tests","Flux nominaux, flux alternatifs et cas d'erreur depuis les scénarios détaillés des UC, plus complet que les user stories","Uniquement les flux nominaux","Uniquement les erreurs"],correct:1,explanation:"UC complets incluent : flux nominal (happy path), flux alternatifs (chemins secondaires valides), et flux d'exception (erreurs, cas limites). Les user stories Agile sont plus légères mais complétées par les critères d'acceptation."},
  {id:515,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans le test de transition d'état, qu'est-ce qu'une transition invalide (invalid transition) ?",options:["Une transition trop rapide","Une transition vers un état inexistant ou qui ne devrait pas être possible depuis l'état courant","Une transition non documentée","Une transition automatique"],correct:1,explanation:"Transition invalide : tentative de passer d'un état à un état non autorisé (ex: passer de 'Fermé' directement à 'Livré' sans passer par 'Payé'). Le système doit rejeter ou ignorer les transitions invalides."},
  {id:516,chapter:4,chapterName:"Techniques de conception de tests",question:"Pour un champ de mot de passe exigeant 8-20 caractères, quelles valeurs BVA 3-valeurs faut-il tester ?",options:["8 et 20 uniquement","7, 8, 9, 19, 20, 21 (6 valeurs : juste sous/à/juste sur chaque limite)","1 et 25","Toutes les longueurs"],correct:1,explanation:"BVA 3-valeurs pour [8-20] : limite inférieure → 7 (invalide), 8 (valide), 9 (valide) ; limite supérieure → 19 (valide), 20 (valide), 21 (invalide). 6 valeurs de test au total."},
  {id:517,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique 'boundary value analysis' appliquée assume sur les défauts ?",options:["Les défauts sont uniformément répartis","Les défauts se concentrent aux frontières entre partitions, là où la logique de traitement change","Les défauts sont au centre des partitions","Les défauts n'existent pas aux frontières"],correct:1,explanation:"La BVA se base sur l'observation empirique que les développeurs font le plus d'erreurs aux valeurs limites (off-by-one errors : utiliser < au lieu de <=, etc.). Les frontières sont les zones à risque."},
  {id:518,chapter:4,chapterName:"Techniques de conception de tests",question:"Un code a 5 décisions (if/else). Combien de tests minimum pour atteindre 100% de couverture de branches ?",options:["5","6","Entre 2 et 2^5 selon les dépendances entre branches","10"],correct:2,explanation:"Avec 5 décisions indépendantes, 100% branch coverage nécessite au minimum 2 tests (tous true, tous false) et au maximum 2^5=32. En pratique, les dépendances réduisent ce nombre."},
  {id:519,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test basée sur les risques impacte sur la priorisation ?",options:["Tous les tests ont la même priorité","Les tests couvrant les risques à haute probabilité × fort impact sont exécutés en premier","Les tests les plus faciles sont prioritaires","Les tests automatisés sont prioritaires"],correct:1,explanation:"Risk-based testing : prioriser les tests selon probabilité × impact du risque. Zone haute priorité (rouge) testée en premier. Si le temps manque, les zones faible risque (vert) sont réduites ou omises."},
  {id:520,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique de conception convient le mieux pour tester les interactions entre paramètres d'une API REST ?",options:["Test exploratoire uniquement","Pairwise testing ou tables de décision pour couvrir les combinaisons de paramètres avec un nombre de tests maîtrisé","BVA uniquement","Test de transition d'état"],correct:1,explanation:"API avec N paramètres optionnels : le test exhaustif est impossible. Pairwise ou tables de décision couvrent les interactions importantes avec un nombre raisonnable de tests."},
  {id:521,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test basée sur les défauts (fault-based testing) vise ?",options:["Trouver tous les défauts","Concevoir des tests ciblant spécifiquement des types de défauts connus et courants","Éviter les défauts","Classer les défauts"],correct:1,explanation:"Fault-based testing : concevoir des tests pour détecter des types de défauts spécifiques (injections SQL, dépassements, off-by-one, mauvaise gestion des null). Inclut error guessing et test de mutation."},
  {id:522,chapter:4,chapterName:"Techniques de conception de tests",question:"Comment la complexité cyclomatique guide-t-elle la conception des tests boîte blanche ?",options:["Elle n'a pas d'impact","Elle indique le nombre minimum de cas de test pour couvrir tous les chemins indépendants du code","Elle mesure la performance","Elle mesure la taille du code"],correct:1,explanation:"Complexité cyclomatique = nombre minimum de cas de test pour couvrir tous les chemins linéairement indépendants. Une complexité de 7 → 7 tests minimum pour la couverture de chemins de base."},
  {id:523,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test 'checklist-based' (basé sur des checklists) utilise ?",options:["Des listes de courses","Des listes d'éléments à vérifier tirées de l'expérience, de standards ou de référentiels de défauts courants","Des checklists de conformité légale uniquement","Des checklists de déploiement"],correct:1,explanation:"Checklist-based testing : utilise des listes d'éléments à vérifier (standards UI, critères d'accessibilité, points de sécurité courants) pour guider l'exécution sans cas de test formels."},
  {id:524,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la limite principale du test de transition d'état pour des systèmes complexes ?",options:["Trop simple","L'explosion combinatoire : un système avec N états et M transitions génère un nombre de séquences de test N-switch exponentiellement grand","Pas assez de transitions","Trop de documentation"],correct:1,explanation:"Pour les systèmes avec de nombreux états et transitions, le test de toutes les séquences N-switch devient exponentiel. On se limite souvent à 0-switch (toutes transitions) et 1-switch (paires de transitions)."},
  {id:525,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test d'instruction (statement coverage) ne garantit pas par rapport au test de branches ?",options:["Il garantit tout","Que toutes les branches (chemins false) sont testées : un if sans else atteint 100% statement mais 0% branch coverage du chemin false","Il est identique","Il est plus fort"],correct:1,explanation:"Ex: if (cond) { doSomething(); } — si cond=true toujours, 100% statement (doSomething exécuté) mais 0% branch pour le chemin false. Branch coverage est plus fort que statement coverage."},
  {id:526,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que l'arbre de classification (classification tree method) permet visuellement ?",options:["Visualiser la hiérarchie de l'équipe","Structurer les dimensions de test en arbre et générer des combinaisons de tests depuis les feuilles (classes d'équivalence)","Visualiser le code","Visualiser les défauts"],correct:1,explanation:"L'arbre de classification organise les dimensions de test (ex: OS, navigateur, langue) en arbre. Les feuilles = classes d'équivalence. Les combinaisons de feuilles = cas de test. Visualisation claire et systématique."},
  {id:527,chapter:4,chapterName:"Techniques de conception de tests",question:"Pour tester une fonction de calcul de tarif avec 3 tranches d'âge et 2 types de contrat, combien de cas minimum avec EP ?",options:["2","5","6 (3 âges × 2 contrats)","12"],correct:2,explanation:"EP multidimensionnel : 3 partitions d'âge × 2 partitions de contrat = 6 combinaisons à tester pour couvrir toutes les partitions valides. On ajoute des tests invalides pour chaque dimension."},
  {id:528,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de couverture de conditions/décisions (C/DC coverage) exige ?",options:["Tester toutes les conditions","Chaque décision doit avoir les résultats true et false, ET chaque condition dans chaque décision aussi","Tester uniquement les décisions","Tester uniquement les conditions"],correct:1,explanation:"C/DC coverage combine : decision coverage (chaque décision true/false) ET condition coverage (chaque condition atomique true/false). Plus fort que l'un ou l'autre seul, moins fort que MC/DC."},
  {id:529,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par injection de fautes (fault injection) réalise ?",options:["Injecter des données","Introduire délibérément des fautes dans le système pour tester sa robustesse et sa gestion d'erreurs","Injecter du code malveillant","Injecter des utilisateurs"],correct:1,explanation:"Fault injection : introduit des fautes délibérées (erreurs réseau, corruption de données, pannes de composants) pour vérifier que le système les détecte, les signale correctement et se rétablit."},
  {id:530,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre test boîte noire fonctionnel et test boîte noire non-fonctionnel ?",options:["Aucune","Fonctionnel : teste CE QUE fait le système (fonctionnalités) ; Non-fonctionnel : teste COMMENT il le fait (performance, sécurité, utilisabilité)","Non-fonctionnel est toujours boîte blanche","Fonctionnel nécessite le code"],correct:1,explanation:"Boîte noire fonctionnel : vérifier que les fonctionnalités produisent les bons résultats. Boîte noire non-fonctionnel : mesurer les attributs de qualité (temps de réponse, taux d'erreur, utilisabilité) sans regarder le code."},
  {id:531,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de robustesse vérifie ?",options:["La résistance physique","Comment le système se comporte avec des entrées invalides, inattendues ou extrêmes (valeurs nulles, caractères spéciaux, dépassements)","La performance maximale","La sécurité réseau"],correct:1,explanation:"Test de robustesse : entrées invalides (null, vide, type incorrect), valeurs extrêmes (Integer.MAX_VALUE), caractères spéciaux (SQL injection, XSS), données corrompues. Le système doit gérer gracieusement."},
  {id:532,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de conception de tests 'behaviour-driven' (BDD) utilise comme format ?",options:["Pseudo-code","Syntaxe Gherkin : Given (contexte), When (action), Then (résultat attendu), lisible par tous","Langage Java","Diagrammes UML"],correct:1,explanation:"BDD Gherkin : Given (état initial/contexte), When (action déclenchante), Then (résultat attendu). Lisible par non-techniciens. Peut être exécuté directement avec Cucumber, SpecFlow, Behave."},
  {id:533,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique de test est la plus adaptée pour un système avec de nombreuses règles métier complexes et imbriquées ?",options:["BVA uniquement","Table de décision : structure toutes les combinaisons de règles métier de façon exhaustive et systématique","Test exploratoire","Couverture d'instructions"],correct:1,explanation:"Règles métier complexes (eligibilité, tarification, workflows) → table de décision. Elle force à identifier toutes les combinaisons de conditions et leurs résultats, révélant des cas oubliés."},
  {id:534,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de couverture LCSAJ (Linear Code Sequence and Jump) vise ?",options:["Couvrir les séquences logiques","Couvrir les séquences de code linéaires entre les points de saut — plus fort que branch coverage","Couvrir les lignes uniquement","Couvrir les fonctions"],correct:1,explanation:"LCSAJ : teste les séquences de code entre points de décision/saut. Plus fort que branch coverage car teste des séquences complètes plutôt que des branches isolées. Utilisé dans les logiciels critiques."},
  {id:535,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est l'utilité du test exploratoire APRÈS l'exécution de tests basés sur des spécifications ?",options:["Il est inutile après","Trouver des défauts que les tests formels n'ont pas couverts, en explorant librement avec la créativité du testeur","Remplacer les tests formels","Vérifier les mêmes cas"],correct:1,explanation:"Test exploratoire complémentaire : les tests formels couvrent le prévu. L'exploration couvre l'imprévu — interactions inattendues, cas limites non spécifiés, comportements emergents. Idéal en fin de cycle."},
  {id:536,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre test de partitionnement et test de frontière dans leur application ?",options:["Aucune","EP sélectionne une valeur représentative dans chaque partition ; BVA sélectionne spécifiquement les valeurs aux frontières entre partitions","EP est plus fort","BVA ne nécessite pas de partitions"],correct:1,explanation:"EP et BVA se combinent : EP identifie les partitions (zones d'équivalence), BVA teste spécifiquement les frontières entre ces partitions. BVA complète EP pour maximiser la détection aux limites."},
  {id:537,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le 'test de chemin de base' (basis path testing) de McCabe garantit ?",options:["Tous les chemins possibles","Que tous les chemins linéairement indépendants sont testés, le nombre minimum étant égal à la complexité cyclomatique","Uniquement les chemins nominaux","Uniquement les branches"],correct:1,explanation:"Basis path testing (McCabe) : identifier l'ensemble des chemins linéairement indépendants (= complexité cyclomatique). Chaque chemin de base est testé → garantit une couverture de branches complète."},
  {id:538,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la bonne approche si la complexité cyclomatique d'une fonction est de 25 ?",options:["Tester uniquement le chemin nominal","Refactoriser la fonction ET la tester : complexité > 10-15 indique un risque élevé de défauts et une difficulté à tester","Ignorer la complexité","Automatiser uniquement"],correct:1,explanation:"Complexité cyclomatique > 10-15 : code risqué, difficile à comprendre et à tester. Recommandation : refactoriser en fonctions plus petites (complexité < 10) ET augmenter la couverture de test."},
  {id:539,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de comparaison (back-to-back testing) utilise ?",options:["Deux testeurs","Deux versions ou implémentations du même système pour comparer leurs sorties sur les mêmes entrées","Deux jeux de données","Deux environnements uniquement"],correct:1,explanation:"Back-to-back testing : exécuter les mêmes tests sur deux versions (ancienne/nouvelle, différentes implémentations) et comparer les sorties. Utile pour les migrations et refactorisations."},
  {id:540,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique utiliser pour tester qu'un site web fonctionne sur Chrome, Firefox, Safari, et 3 résolutions d'écran ?",options:["Tester toutes les 12 combinaisons","Pairwise testing : couvre toutes les paires (navigateur, résolution) avec moins de cas que le test exhaustif","BVA","Partitionnement uniquement"],correct:1,explanation:"3 navigateurs × 3 résolutions = 9 combinaisons exhaustives. Pairwise peut couvrir toutes les paires avec 9 tests (ou moins selon l'algorithme), mais l'exhaustif est ici abordable. Pour plus de paramètres, pairwise devient critique."},
  {id:541,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test de propriété (property-based testing) fait ?",options:["Teste des propriétés du système","Génère automatiquement de nombreuses entrées aléatoires pour vérifier que des propriétés (invariants) sont toujours vraies","Teste des propriétés graphiques","Génère de la documentation"],correct:1,explanation:"Property-based testing (QuickCheck, Hypothesis) : définit des propriétés (ex: 'trier puis chercher = même résultat que chercher directement') et génère des centaines d'entrées aléatoires pour les vérifier."},
  {id:542,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans le contexte ISTQB, qu'est-ce qu'une 'technique de test' à proprement parler ?",options:["Un outil de test","Une procédure systématique pour sélectionner, dériver ou identifier les conditions de test et les cas de test associés","Un type de test","Un niveau de test"],correct:1,explanation:"Technique de test = méthode systématique pour dériver les conditions et cas de test depuis la base de test. Exemples : EP, BVA, table de décision, transition d'état, couverture d'instructions, error guessing."},
  {id:543,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de contrat (contract testing) au niveau des microservices vérifie spécifiquement ?",options:["Les contrats légaux","Que chaque consommateur et fournisseur de service respectent le contrat d'interface défini entre eux","La performance des contrats","La sécurité des contrats"],correct:1,explanation:"Contract testing (Pact) : le consommateur définit ses attentes (contrat), le fournisseur vérifie qu'il les respecte. Permet de tester les intégrations sans déployer tous les services simultanément."},
  {id:544,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la bonne interprétation de 70% de couverture de branches dans un rapport de test ?",options:["70% des tests passent","70% des branches du code ont été exécutées par les tests ; 30% des branches n'ont jamais été testées","70% du code est correct","70% des exigences sont couvertes"],correct:1,explanation:"70% branch coverage signifie que 30% des branches (chemins true/false des décisions) n'ont jamais été exécutées. Ces branches non testées représentent un risque de défauts non détectés."},
  {id:545,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique utiliser pour tester un système de feux de circulation avec états Vert/Orange/Rouge ?",options:["BVA","Partitionnement","Test de transition d'état : modélise les 3 états et les transitions valides/invalides","Table de décision"],correct:2,explanation:"Feux de circulation = système à états (Vert → Orange → Rouge → Vert). La transition d'état permet de tester : transitions valides (Vert→Orange), invalides (Vert→Rouge directement), et comportements dans chaque état."},
  {id:546,chapter:4,chapterName:"Techniques de conception de tests",question:"Que signifie 'condition don't care' dans une table de décision réduite ?",options:["La condition est importante","La valeur de cette condition n'affecte pas les actions pour cette règle, permettant de fusionner des colonnes","La condition est inconnue","La condition est toujours vraie"],correct:1,explanation:"'Don't care' (-) : la valeur de la condition n'influence pas les actions pour cette règle. Permet de fusionner des colonnes similaires et de réduire le nombre de règles dans la table."},
  {id:547,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la différence entre test fonctionnel et non-fonctionnel dans l'approche de conception ?",options:["Aucune","Fonctionnel : basé sur les spécifications de comportement ; Non-fonctionnel : basé sur des modèles de qualité (ISO 25010) et des critères mesurables","Fonctionnel utilise toujours EP","Non-fonctionnel n'a pas de technique"],correct:1,explanation:"Test fonctionnel : EP, BVA, tables de décision, UC. Test non-fonctionnel : modèles de charge (performance), listes de vulnérabilités (sécurité), heuristiques d'utilisabilité. Les techniques diffèrent selon l'attribut mesuré."},
  {id:548,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique 'negative testing' (test négatif) cherche à vérifier ?",options:["Des tests qui échouent","Que le système rejette correctement les entrées invalides et gère les situations d'erreur de façon appropriée","Des tests de performance","Des tests sans résultats"],correct:1,explanation:"Test négatif : vérifier le comportement avec des entrées invalides (partition invalide de EP), valeurs hors limites (BVA), données manquantes. Le système doit rejeter gracieusement et produire les bons messages d'erreur."},
  {id:549,chapter:4,chapterName:"Techniques de conception de tests",question:"Dans le cadre ISTQB, comment appelle-t-on le fait de choisir quelles techniques appliquer selon le contexte ?",options:["Automatisation","Stratégie de test : le choix des techniques dépend du type de système, des risques, des exigences et des contraintes","Planification uniquement","Exécution"],correct:1,explanation:"La stratégie de test guide le choix des techniques : EP/BVA pour entrées numériques, tables de décision pour règles métier, transition d'état pour systèmes à états, couverture de code pour logiciels critiques."},
  {id:550,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test de branche (branch coverage) est aussi appelé ?",options:["Statement coverage","Decision coverage ou edge coverage : couvrir chaque sortie (branche) de chaque décision","Path coverage","Condition coverage"],correct:1,explanation:"Branch coverage = decision coverage = edge coverage : chaque résultat (true/false) de chaque décision dans le code doit être exercé par au moins un test. Synonymes dans la plupart des contextes."},
  {id:551,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la finalité du test de valeur limite dans le contexte d'un champ numérique avec des contraintes MIN et MAX ?",options:["Tester uniquement les valeurs valides","Tester les valeurs à et autour des limites MIN et MAX : juste en dessous, à la limite, juste au-dessus pour les deux bornes","Tester uniquement les valeurs extrêmes invalides","Tester aléatoirement"],correct:1,explanation:"Pour [MIN, MAX] : BVA teste MIN-1 (invalide), MIN (valide), MIN+1 (valide), MAX-1 (valide), MAX (valide), MAX+1 (invalide). Ces 6 valeurs (BVA 3-valeurs) couvrent les deux frontières complètement."},
  {id:552,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test 'statement coverage' garantit comme niveau minimal de couverture ?",options:["100% branch coverage","Que chaque instruction exécutable a été exécutée au moins une fois — le niveau de couverture le moins exigeant","100% path coverage","100% MC/DC"],correct:1,explanation:"Statement (instruction) coverage : le plus faible niveau de couverture de code boîte blanche. 100% statement ne garantit ni branch, ni condition, ni path coverage. C'est la baseline minimale."},
  {id:553,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la bonne définition d'une partition d'équivalence invalide ?",options:["Une partition incorrecte","Un ensemble de valeurs d'entrée que le système ne devrait pas accepter et pour lesquelles il doit produire un comportement d'erreur","Une partition non testée","Une partition vide"],correct:1,explanation:"Partition invalide : valeurs hors des limites acceptables. Ex: pour un âge [0-120], partitions invalides = âge < 0 et âge > 120. Le système doit rejeter ces valeurs avec un message d'erreur approprié."},
  {id:554,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle technique de test est la plus adaptée pour vérifier la robustesse face à des injections SQL ?",options:["BVA","Test basé sur des listes de vulnérabilités (OWASP Top 10) et error guessing avec des payloads d'injection connus","Partitionnement standard","Test de transition d'état"],correct:1,explanation:"Sécurité/injection SQL : utiliser des listes de payloads d'attaque connus (OWASP), error guessing (que se passe-t-il avec ' OR 1=1 --?), et des outils DAST. Les techniques standard EP/BVA sont insuffisantes seules."},
  {id:555,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle relation existe entre les techniques boîte noire et boîte blanche ?",options:["Elles s'excluent mutuellement","Elles sont complémentaires : boîte noire vérifie le comportement externe, boîte blanche vérifie la structure interne","Boîte blanche est toujours meilleure","Boîte noire remplace boîte blanche"],correct:1,explanation:"Complémentarité : boîte noire (EP, BVA, tables) dérive des tests des spécifications. Boîte blanche (couverture de code) vérifie que la structure interne est bien exercée. Combiner les deux maximise la couverture."},
  {id:556,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le 'test de chemin critique' vise dans le contexte de la gestion de projet ?",options:["Le chemin le plus court","Tester les fonctionnalités sur le chemin critique du planning du projet, qui déterminent la date de livraison","Le chemin le plus risqué du code","Le chemin le plus long"],correct:1,explanation:"Chemin critique projet : séquence de tâches déterminant la durée minimale. Tester en priorité les fonctionnalités sur ce chemin réduit le risque de retard. (Distinct du path coverage boîte blanche.)"},
  {id:557,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test 'back-to-back' permet de détecter dans le contexte de la migration de systèmes ?",options:["Des problèmes de performance","Des divergences de comportement entre l'ancien et le nouveau système sur les mêmes données d'entrée","Des problèmes de sécurité","Des problèmes d'interface"],correct:1,explanation:"Lors d'une migration ou refactorisation, back-to-back testing exécute les deux systèmes en parallèle. Toute divergence de sortie est un défaut potentiel de migration à investiguer."},
  {id:558,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par injection de valeurs nulles (null/empty testing) vérifie ?",options:["Que les valeurs null sont interdites","Que le système gère correctement les valeurs null, vides ou manquantes sans planter (NullPointerException, etc.)","Que les champs sont obligatoires","Que les validations fonctionnent"],correct:1,explanation:"Test null/empty : fournir null, chaîne vide, liste vide, 0, à toutes les entrées. Vérifie que le système ne plante pas (NullPointerException, IndexOutOfBounds) et affiche des messages d'erreur appropriés."},
  {id:559,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la finalité d'un test de régression sélectif basé sur l'analyse d'impact ?",options:["Exécuter tous les tests","N'exécuter que les tests affectés par les changements spécifiques pour réduire le temps d'exécution tout en maintenant la couverture pertinente","Supprimer des tests","Prioriser les tests lents"],correct:1,explanation:"Régression sélective : analyser quels composants sont affectés par les changements → exécuter uniquement les tests couvrant ces composants. Réduit le temps de feedback en CI/CD tout en maintenant la confiance."},
  {id:560,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le test 'boundary analysis' pour les dates peut impliquer ?",options:["Tester uniquement aujourd'hui","Tester les dates limites : 28/29 février (années bissextiles), 31 décembre/1 janvier, formats invalides, années sur 2 vs 4 chiffres","Tester uniquement les formats","Tester les fuseaux horaires uniquement"],correct:1,explanation:"BVA pour les dates : 28-29 fév (bissextile/non), 31 déc/1 janv (changement d'année), 30/31 selon le mois, années 1999/2000 (Y2K), 2038 (Unix timestamp). Les dates sont une source classique de défauts limites."},
  {id:561,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test de documentation (specification-based) dérive ses tests depuis ?",options:["Uniquement le code","Les spécifications, exigences, cas d'utilisation, règles métier — sans avoir besoin d'accéder au code source","Les conversations","Les tests précédents uniquement"],correct:1,explanation:"Specification-based (boîte noire) : toutes les techniques dérivant des tests depuis les spécifications (EP, BVA, UC, tables de décision) sans accès au code. Les tests reflètent ce qui EST SPÉCIFIÉ."},
  {id:562,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la principale limitation de la couverture de code comme seule mesure de qualité des tests ?",options:["Elle est trop difficile à mesurer","100% de couverture de code ne garantit pas l'absence de défauts : des tests peuvent couvrir le code sans vérifier les comportements corrects via des assertions précises","Elle prend trop de temps","Elle coûte trop cher"],correct:1,explanation:"Paradoxe : un test sans assertion peut atteindre 100% de couverture de code sans rien vérifier. La couverture mesure l'exécution, pas la qualité de la vérification. Les assertions sont indispensables."},
  {id:563,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que la technique de test par décomposition fonctionnelle vise ?",options:["Décomposer le code","Identifier les fonctions du système à tester en les décomposant hiérarchiquement pour s'assurer qu'aucune n'est oubliée","Décomposer les équipes","Décomposer le planning"],correct:1,explanation:"Décomposition fonctionnelle : créer un arbre des fonctions du système (du général au particulier). Chaque feuille représente une fonctionnalité testable. Garantit une couverture systématique de toutes les fonctions."},
  {id:564,chapter:4,chapterName:"Techniques de conception de tests",question:"Qu'est-ce que le 'test oracle' dans le contexte du test boîte noire ?",options:["Un logiciel Oracle","Le mécanisme permettant de déterminer si un résultat de test est correct ou non (spécification, ancien système, règle métier)","Un oracle de base de données","Un testeur expérimenté"],correct:1,explanation:"Oracle de test : toute source d'information permettant de juger si un résultat est correct. Peut être : une spécification, un autre système (back-to-back), une formule mathématique, un expert métier."},
  {id:565,chapter:4,chapterName:"Techniques de conception de tests",question:"Quelle est la valeur ajoutée d'appliquer plusieurs techniques sur le même composant ?",options:["Redondance inutile","Augmenter la confiance : chaque technique peut révéler des défauts que les autres ne trouvent pas, selon leur angle d'attaque","Augmenter les coûts uniquement","Réduire la couverture"],correct:1,explanation:"Combinaison de techniques : EP + BVA couvre les partitions ET les frontières. Ajouter les tables de décision couvre les combinaisons. Ajouter la couverture de code vérifie la structure interne. Chaque technique apporte un angle différent."},

  // ─── CH5 : GESTION DES TESTS (renforcement) ───
  {id:566,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'une stratégie de test proactive vs réactive ?",options:["Aucune différence","Proactive : planifie et prévient les risques avant qu'ils surviennent ; Réactive : répond aux défauts trouvés pendant l'exécution","Réactive est meilleure","Proactive est uniquement pour les grands projets"],correct:1,explanation:"Stratégie proactive : identifier les risques et concevoir les tests avant l'exécution (risk-based). Stratégie réactive : adapter les tests en réponse aux défauts et problèmes découverts pendant les tests."},
  {id:567,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre un plan de test maître et un plan de test de niveau ?",options:["Aucune","Plan maître : couvre le projet entier de façon globale ; Plan de niveau : détaille un niveau de test spécifique (TC, TI, TS)","Plan de niveau est plus important","Plan maître est toujours suffisant"],correct:1,explanation:"Plan de test maître : vue globale du projet (stratégie, niveaux, types, ressources). Plan de niveau : détail spécifique à un niveau (ex: plan de test unitaire, plan de test système) avec son propre périmètre."},
  {id:568,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion des risques de test implique comme activités ?",options:["Uniquement identifier les risques","Identifier, analyser (probabilité × impact), traiter (réduire, transférer, accepter), et surveiller les risques tout au long du projet","Uniquement surveiller les risques","Uniquement corriger les risques"],correct:1,explanation:"Gestion des risques : 1) Identifier les risques qualité, 2) Analyser (probabilité × impact = exposition), 3) Traiter (réduire via tests, transférer via contrats, accepter), 4) Surveiller et mettre à jour."},
  {id:569,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un indicateur de performance de test (KPI) doit avoir pour être utile ?",options:["Être complexe","Être mesurable, pertinent pour les objectifs, traçable dans le temps et actionnable pour prendre des décisions","Être unique","Être difficile à collecter"],correct:1,explanation:"KPI utile : SMART (Spécifique, Mesurable, Atteignable, Pertinent, Temporel). Doit indiquer une tendance (amélioration/dégradation) et permettre de prendre des décisions basées sur les données."},
  {id:570,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un critère de suspension de test (suspension criteria) déclenche ?",options:["La fin du projet","L'arrêt temporaire des tests quand une condition bloquante est atteinte (ex: nombre de défauts critiques dépassant un seuil)","La reprise des tests","L'annulation du projet"],correct:1,explanation:"Critères de suspension : conditions déclenchant l'arrêt temporaire (ex: > 5 défauts critiques ouverts, environnement instable, build cassé). Les tests reprennent quand les critères de reprise sont satisfaits."},
  {id:571,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre estimation bottom-up et top-down en test ?",options:["Aucune","Bottom-up : estimer chaque tâche individuelle puis totaliser ; Top-down : allouer un budget global puis le décomposer","Top-down est plus précis","Bottom-up est toujours meilleur"],correct:1,explanation:"Bottom-up : décomposer le travail en tâches élémentaires, estimer chacune, totaliser. Plus précis mais plus long. Top-down : partir du budget ou délai global, puis décomposer. Plus rapide mais moins précis."},
  {id:572,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la documentation de test minimaliste (Agile) recommande ?",options:["Zéro documentation","Documenter juste assez pour être utile : cas de test légers, résultats traçables, défauts enregistrés, sans sur-documenter","Documentation complète","Documentation après les tests uniquement"],correct:1,explanation:"En Agile : 'just enough' documentation. Les cas de test peuvent être des listes de vérification, des scénarios BDD. L'important est la traçabilité et la valeur, pas la quantité de documentation."},
  {id:573,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la responsabilité de l'équipe Agile (plutôt que d'un test manager) pour les tests ?",options:["Aucune responsabilité","Responsabilité collective : toute l'équipe (développeurs, testeurs, PO) partage la responsabilité de la qualité","Uniquement les testeurs","Uniquement le Scrum Master"],correct:1,explanation:"En Agile : la qualité est une responsabilité collective. Les développeurs écrivent des tests unitaires, les testeurs s'intègrent dans l'équipe, le PO définit les critères d'acceptation. Pas de silo."},
  {id:574,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'un baseline de test (test baseline) ?",options:["La base de données de test","Une version approuvée et gelée du testware (cas de test, scripts) servant de référence pour les comparaisons futures","Le premier test exécuté","La ligne de base du planning"],correct:1,explanation:"Test baseline : version verrouillée du testware à un moment donné (ex: après la revue du plan de test). Toute modification ultérieure est contrôlée. Permet de comparer les résultats entre versions."},
  {id:575,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le 'test reporting' doit adapter selon l'audience ?",options:["Un seul rapport pour tous","Le niveau de détail et le langage : technique pour l'équipe de développement, synthétique et business pour le management","Le même rapport mais en différentes langues","Des rapports automatiques uniquement"],correct:1,explanation:"Rapports pour l'équipe dev : détails techniques (défauts, logs, couverture de code). Rapports pour le management : tableau de bord, % tests passés, risques résiduels, recommandation go/no-go."},
  {id:576,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le suivi de défauts (defect tracking) permet de faire ?",options:["Trouver les coupables","Suivre l'état de chaque défaut, mesurer les tendances (burn-down), prioriser les corrections et prendre les décisions go/no-go","Automatiser les tests","Générer les cas de test"],correct:1,explanation:"Defect tracking : état de chaque défaut (ouvert/en cours/corrigé/fermé), métriques (défauts ouverts/fermés par jour), tendances (burn-down), alertes sur les défauts critiques non résolus."},
  {id:577,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la revue en fin de projet (rétrospective) dans le contexte des tests examine ?",options:["Uniquement les défauts","Ce qui a bien fonctionné, ce qui a mal fonctionné, les leçons apprises et les améliorations à apporter pour le prochain projet","Les performances de l'équipe","Le budget consommé uniquement"],correct:1,explanation:"Rétrospective de test : analyser l'efficacité du processus (défauts trouvés tôt/tard, efficacité des techniques utilisées), documenter les leçons apprises, proposer des améliorations de processus."},
  {id:578,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre niveau de test et type de test ?",options:["Aucune","Niveau : à quelle étape du développement (unitaire, intégration, système, acceptation) ; Type : quel aspect est testé (fonctionnel, performance, sécurité)","Type est plus important","Niveau est uniquement technique"],correct:1,explanation:"Niveau de test = positionnement dans le cycle (TC, TI, TS, TA). Type de test = ce qu'on teste (fonctionnel, performance, sécurité, utilisabilité). Chaque niveau peut inclure plusieurs types."},
  {id:579,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion de configuration des données de test assure ?",options:["Que les données sont correctes","Que les données de test sont versionnées, reproductibles, cohérentes avec l'environnement et conformes aux règles de confidentialité","Que les données sont dans la base","Que les données sont supprimées"],correct:1,explanation:"Gestion des données de test : versionnement, cohérence entre environnements (dev/test/prod), conformité RGPD (anonymisation), reproductibilité (mêmes données = mêmes résultats), et maintenance."},
  {id:580,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'entrée (input) pour l'estimation des tests comprend typiquement ?",options:["Uniquement le nombre de cas de test","Taille et complexité du système, risques, niveaux et types de test, compétences de l'équipe, historique de projets similaires","Uniquement le budget disponible","Uniquement le délai"],correct:1,explanation:"Inputs pour l'estimation : taille fonctionnelle (points de fonction, user stories), complexité, risques identifiés, niveaux de test requis, réutilisation possible du testware, historique de productivité."},
  {id:581,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce qu'une anomalie de test (test incident) doit contenir pour être exploitable ?",options:["Juste le statut Réussi/Échoué","Identifiant, titre, description précise, étapes de reproduction, résultat réel vs attendu, environnement, sévérité, pièces jointes","Uniquement le nom du testeur","Uniquement la date"],correct:1,explanation:"Rapport d'anomalie complet : ID unique, titre descriptif, préconditions, étapes reproductibles, résultat réel, résultat attendu, environnement (OS, version, navigateur), sévérité, captures d'écran/logs."},
  {id:582,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la priorisation des tests basée sur la valeur business implique ?",options:["Tester uniquement ce qui est technique","Tester d'abord les fonctionnalités qui ont le plus de valeur pour l'utilisateur/business en cas de temps limité","Tester uniquement ce qui est difficile","Tester uniquement les nouvelles fonctionnalités"],correct:1,explanation:"Priorisation par valeur business : si le temps manque, les tests des fonctionnalités à forte valeur (parcours d'achat, paiement, connexion) passent avant les fonctionnalités secondaires."},
  {id:583,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la finalité du 'test charter' dans le test exploratoire basé sur des sessions ?",options:["Un document légal","Une description brève de la mission de la session exploratoire : objectif, cible, et approche suggérée","Un contrat de test","Un plan de test complet"],correct:1,explanation:"Test charter : '2-3 lignes définissant QUOI explorer (zone ciblée), COMMENT (approche) et POURQUOI (objectif)'. Structure la session sans la sur-contraindre. Utilisé dans le session-based test management."},
  {id:584,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la matrice de traçabilité bidirectionnelle permet ?",options:["Tracer les testeurs","Naviguer des exigences vers les tests (vérifier la couverture) ET des tests vers les exigences (comprendre l'impact des changements)","Tracer les défauts uniquement","Tracer les versions"],correct:1,explanation:"Traçabilité bidirectionnelle : exigence → cas de test (couverture) ET cas de test → exigence (impact analysis). Si une exigence change, on sait immédiatement quels tests doivent être mis à jour."},
  {id:585,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le concept de 'shift-left testing' requiert de la part des testeurs ?",options:["Travailler plus tôt le matin","S'impliquer dès les phases d'exigences et de conception pour prévenir les défauts et améliorer la testabilité","Faire uniquement des tests unitaires","Faire uniquement des revues"],correct:1,explanation:"Shift-left : les testeurs participent aux revues d'exigences et de conception, identifient les risques tôt, conseillent sur la testabilité, et commencent à concevoir les tests avant la fin du développement."},
  {id:586,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre audit de test et revue de test ?",options:["Aucune","Audit : examen indépendant par des auditeurs externes pour la conformité ; Revue : examen interne du testware pour améliorer la qualité","Audit est moins rigoureux","Revue est externe"],correct:1,explanation:"Audit de test : examen indépendant de conformité du processus de test à des standards (ISO 29119, CMMI). Revue de test : examen interne des livrables de test (cas de test, plan) pour améliorer la qualité."},
  {id:587,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la courbe de burn-down des défauts (defect burn-down) représente ?",options:["La vitesse de correction","L'évolution du nombre de défauts ouverts dans le temps, permettant de prédire si le projet peut livrer dans les délais","La courbe de performance","La courbe d'effort"],correct:1,explanation:"Defect burn-down : nombre de défauts ouverts au fil du temps. Si la courbe ne descend pas assez vite, le projet peut ne pas atteindre les critères de sortie dans les délais. Outil de décision go/no-go."},
  {id:588,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la gestion des environnements de test doit garantir ?",options:["Des environnements identiques à la production en tout point","Des environnements stables, disponibles quand nécessaire, représentatifs de la production, et correctement configurés pour chaque niveau de test","Des environnements physiques uniquement","Un seul environnement partagé"],correct:1,explanation:"Environnements de test : stabilité (ne pas changer pendant les tests), disponibilité (selon les créneaux planifiés), représentativité (suffisamment proche de la production), isolation entre équipes."},
  {id:589,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la responsabilité du test manager lors d'une décision go/no-go ?",options:["Prendre la décision seul","Fournir aux parties prenantes les informations objectives sur les risques résiduels pour qu'elles prennent une décision éclairée","Toujours recommander de livrer","Toujours bloquer la livraison"],correct:1,explanation:"Le test manager ne prend pas la décision go/no-go seul : il fournit les données (défauts ouverts, couverture, risques résiduels) et une recommandation. La décision finale appartient aux parties prenantes."},
  {id:590,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la métrique 'Mean Time To Detect' (MTTD) mesure ?",options:["La durée des tests","Le temps moyen entre l'introduction d'un défaut et sa détection — un MTTD faible indique une détection rapide","La durée de correction","Le temps moyen entre pannes"],correct:1,explanation:"MTTD bas = bonne pratique : les défauts sont détectés rapidement (peu de temps après leur introduction). Tests fréquents (CI/CD), code review et intégration continue réduisent le MTTD."},
  {id:591,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la répartition des types de défauts par phase permet de diagnostiquer ?",options:["La vitesse des testeurs","Les défauts concentrés dans une phase révèlent des problèmes de qualité dans les activités de cette phase (exigences mal analysées, conception incorrecte)","Le nombre de testeurs nécessaires","Le budget futur"],correct:1,explanation:"Si la majorité des défauts vient des exigences → renforcer les revues d'exigences. Des défauts d'intégration nombreux → améliorer les interfaces entre équipes. L'analyse par phase guide les améliorations de processus."},
  {id:592,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre test indépendant niveau 1, 2 et 3 ?",options:["Aucune différence pratique","Niveau 1 : même développeur ; Niveau 2 : autre personne de l'équipe ; Niveau 3 : équipe de test indépendante — l'indépendance augmente l'objectivité","Niveau 3 est toujours meilleur","Niveau 1 est interdit"],correct:1,explanation:"Niveaux d'indépendance ISTQB : 0=le développeur lui-même, 1=collègue développeur, 2=équipe de test interne, 3=équipe externe, 4=testeurs d'une autre organisation. Plus indépendant = plus objectif mais aussi plus coûteux."},
  {id:593,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que l'archivage du testware en fin de projet implique ?",options:["Supprimer tout le testware","Conserver les artefacts réutilisables (cas de test, scripts, données) dans un référentiel versionné pour les projets futurs","Archiver uniquement les rapports","Garder uniquement les défauts"],correct:1,explanation:"Archivage du testware : identifier les artefacts réutilisables (cas de test génériques, scripts d'automatisation, données de test), les versionner, les documenter, et les stocker pour réutilisation future."},
  {id:594,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la finalité du test de confirmation (re-test) dans le cycle de gestion des défauts ?",options:["Trouver de nouveaux défauts","Vérifier spécifiquement que le défaut signalé a été corrigé en re-exécutant exactement le cas de test qui l'avait révélé","Exécuter tous les tests","Vérifier les performances après correction"],correct:1,explanation:"Re-test/test de confirmation : exécuter exactement le même cas de test qui avait détecté le défaut, dans le même environnement, pour confirmer que la correction résout bien le problème signalé."},
  {id:595,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la revue du rapport de synthèse de test par les parties prenantes permet ?",options:["De valider les testeurs","De prendre des décisions éclairées (livrer ou non) basées sur les métriques de qualité et les risques résiduels documentés","De corriger les défauts","De modifier les exigences"],correct:1,explanation:"La revue du rapport final permet aux décideurs (product owner, management, client) de comprendre l'état de qualité du système et de prendre une décision go/no-go éclairée, avec une visibilité sur les risques résiduels."},
  {id:596,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que le concept de 'testing quadrants' (quadrants de test Agile) organise ?",options:["Les testeurs en 4 groupes","4 quadrants combinant tests automatisés/manuels et tests fonctionnels/non-fonctionnels pour guider la stratégie Agile","4 niveaux de test","4 types de défauts"],correct:1,explanation:"Quadrants Agile (Brian Marick) : Q1 (unitaires, composants — automatisés), Q2 (fonctionnels, histoire — automatisés+manuels), Q3 (exploratoire, utilisabilité — manuels), Q4 (performance, sécurité — outils)."},
  {id:597,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la méthode Delphi pour l'estimation des tests implique ?",options:["Utiliser des outils","Itérations d'estimations anonymes par des experts avec discussion des écarts jusqu'à convergence vers un consensus","Une seule estimation d'expert","Une estimation automatique"],correct:1,explanation:"Méthode Delphi : experts estiment individuellement et anonymement, les estimations sont partagées, les écarts discutés, puis ré-estimation. Réduit le biais de conformité et converge vers un consensus fiable."},
  {id:598,chapter:5,chapterName:"Gestion des tests",question:"Quelle est la différence entre la stratégie de test analytique et la stratégie basée sur les modèles ?",options:["Aucune","Analytique : basée sur l'analyse des risques et des exigences ; Modèle : utilise des modèles formels du système pour dériver les tests","Analytique est meilleure","Modèle est toujours automatisé"],correct:1,explanation:"Stratégie analytique : analyser risques/exigences pour prioriser. Stratégie basée sur modèles : créer des modèles (machines d'état, diagrammes de flux) et en dériver les tests automatiquement. Les deux sont valides selon le contexte."},
  {id:599,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la surveillance des tests (test monitoring) pendant l'exécution implique ?",options:["Regarder les testeurs travailler","Collecter en temps réel les métriques d'avancement (tests exécutés, défauts ouverts, couverture) et comparer avec le plan","Exécuter des tests supplémentaires","Modifier le plan de test"],correct:1,explanation:"Monitoring continu : comparer l'avancement réel (tests exécutés, défauts trouvés) avec le plan. Identifier les écarts, prendre des actions correctives (réallouer les ressources, ajuster le périmètre)."},
  {id:600,chapter:5,chapterName:"Gestion des tests",question:"Qu'est-ce que la technique d'estimation par points de fonction apporte à l'estimation des tests ?",options:["Une estimation de la performance","Une mesure de la taille fonctionnelle du système (indépendante de la technologie) permettant d'estimer l'effort de test par analogie","Une estimation du budget","Une estimation du nombre de testeurs"],correct:1,explanation:"Points de fonction (IFPUG, COSMIC) : mesurent la taille fonctionnelle indépendamment de la technologie. Peuvent être utilisés pour estimer l'effort de test par analogie avec des projets passés de taille similaire."},
];





