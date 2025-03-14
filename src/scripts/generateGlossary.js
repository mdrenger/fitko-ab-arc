const fs = require('fs');
const path = require('path');
const { Parser } = require('n3');

function loadAndPrepareTurtle(turtleFileName = 'FIT_AM_terminology.ttl', directoryName = 'glossary') {
  const turtleFilePath = path.join(process.cwd(), 'content', directoryName, turtleFileName);
  const turtleContent = fs.readFileSync(turtleFilePath, 'utf8');
  const parser = new Parser();
  const quads = parser.parse(turtleContent);
  const conceptMap = {};

  for (const quad of quads) {
    const subjectValue = quad.subject.value;
    const predicateValue = quad.predicate.value;
    const objectValue = quad.object.value;
    const objectId = quad.object.id;

    if (predicateValue.includes('rdf-syntax-ns') && hasTTLTag(objectValue, 'core#Concept')) {
      conceptMap[subjectValue] = {};
    }

    if (hasTTLTag(predicateValue,'prefLabel') && objectId.includes('@de')) {
        if (!conceptMap[subjectValue]) {
          conceptMap[subjectValue] = {};
        }
        conceptMap[subjectValue].label = objectValue;
    }

    if (predicateValue.includes('skos') && predicateValue.includes('definition')) {
      if (!conceptMap[subjectValue]) {
        conceptMap[subjectValue] = {};
      }
      conceptMap[subjectValue].definition = objectValue;
    }
  }

  const concepts = Object.values(conceptMap).filter(concept => concept.label);
  return concepts;
}

function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function generateMarkdown(concepts) {
  let markdownContent = '# Terminologie des Föderalen IT-Architekturmanagements\n\n' +
    ':::info Pflege und Redaktionsprozess\n' +
    'Informationen zur Pflege und zum Redaktionsprozess der Terminologie finden sich [im zugehörigen openCode-Repository](https://gitlab.opencode.de/it-planungsrat/fit-ab/terminology/).\n' +
    ':::\n\n';
    
  const sortedConcepts = concepts.sort((a, b) => {
    const labelA = a.label.toLowerCase();
    const labelB = b.label.toLowerCase();
    return labelA < labelB ? -1 : labelA > labelB ? 1 : 0;
  });

  const groupsByLetter = {};

  sortedConcepts.forEach(concept => {
    concept.label = capitalizeFirstLetter(concept.label);
    const firstLetter = concept.label.trim().charAt(0).toUpperCase();

    if (!groupsByLetter[firstLetter]) {
      groupsByLetter[firstLetter] = [];
    }
    groupsByLetter[firstLetter].push(concept);
  });

  const sortedLetters = Object.keys(groupsByLetter).sort();
  sortedLetters.forEach(letter => {
    markdownContent += `## ${letter}\n\n`;
    groupsByLetter[letter].forEach(concept => {
      markdownContent += `### ${concept.label}\n\n`;
      
      if (concept.definition) {
        markdownContent += `${concept.definition}\n\n`;
      }
      markdownContent += '---\n\n';
    });
  });
  return markdownContent;
}

function hasTTLTag(glossaryKeyValue, searchTag) {
  return glossaryKeyValue.includes('skos') && glossaryKeyValue.includes(searchTag)
}

function main() {
  const concepts = loadAndPrepareTurtle();
  const markdown = generateMarkdown(concepts);
  const outputPath = path.join(process.cwd(), 'docs', 'glossary.md');
  fs.writeFileSync(outputPath, markdown);
  console.log(`Glossary markdown generated successfully: ${outputPath}`);
}

main();
