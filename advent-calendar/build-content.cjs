const fs = require('node:fs');
const path = require('node:path');
global.window = {};
require('../data.js');

const features = [
  ['clip', 'What would fearless curiosity look like?', 'Anna Beata connects the curiosity she remembers from childhood with a more human approach to leadership in quantum.'],
  ['takeaway', 'What does confidence look like in deep tech?', 'Devika’s conversation connects confidence and resilience with the work of building new technologies and leading through uncertainty.'],
  ['clip', 'A career between engineering and business', 'Sabine reflects on moving between technical and business work and making room for the life she wants outside it.'],
  ['takeaway', 'From electrical engineering to quantum code', 'Sara used coding to explore quantum ideas firsthand. Her path shows how engineering skills can give you a starting point while you learn a new field.'],
  ['clip', 'How do you keep going through the noise?', 'Jennifer talks about building confidence and staying focused on the work in front of you.'],
  ['clip', 'What can a business degree bring to quantum?', 'Petra’s route into deep tech shows where business experience can help turn a new technology into something people can use.'],
  ['clip', 'Who takes a chance on emerging talent?', 'Sierra reflects on the people around her who were willing to take a chance and how that shaped her sense of opportunity.'],
  ['clip', 'Designing security into quantum networks', 'Marie-Eve’s episode looks at quantum networking and the choices teams can make while the infrastructure is still taking shape.'],
  ['clip', 'A career pivot can open another door', 'Sahar reflects on changing direction and bringing quantum work beyond academia.'],
  ['infographic', 'Connecting quantum milestones to business value', 'Noelle makes the case for tying each technical milestone to a concrete business outcome.'],
  ['clip', 'What changes when you find a role model?', 'Bruna shares how visible role models, outreach, and Portuguese-language education can help more people find a place in quantum.'],
  ['infographic', 'Imagination as a quantum skill', 'Harshitta connects curiosity and imagination with applied quantum machine learning and energy-efficient systems.'],
  ['infographic', 'Building quantum computers in modules', 'Sahar explains why teams are exploring ways to connect smaller processors and why collaboration matters to that work.'],
  ['infographic', 'Turning quantum research into usable products', 'Rachel describes the engineering and leadership involved in moving from an uncertain research question toward a system people can use.'],
  ['takeaway', 'Try a few doors before choosing one', 'Karuna encourages early-career listeners to explore through internships and use those experiences to discover which work interests them.'],
  ['infographic', 'What turns research excitement into progress?', 'Alicia connects quantum chemistry with the work of building partnerships and finding practical applications.'],
  ['takeaway', 'Turning quantum security awareness into action', 'Olga argues for moving from awareness to implementation and building partnerships that can deliver secure systems.'],
  ['infographic', 'Who owns quantum readiness?', 'Louise brings quantum readiness into the boardroom, where leaders can connect accountability with authority and make risk decisions.'],
  ['takeaway', 'The people and policies around quantum technology', 'Ria looks at quantum as a system shaped by technical choices, public policy, security, and the communities affected by it.'],
  ['infographic', 'From galaxies to qubits', 'Danica went from building telescopes to working in quantum hardware. She explores where quantum computing could help with chemistry and materials simulation.'],
  ['infographic', 'Finding your place in quantum', 'Marina moved from software development into physics. She explains how comparisons with classical methods help clarify where quantum could offer an advantage.'],
  ['takeaway', 'Can quantum computers share the work?', 'María explains how networked quantum computers could divide a workload and why coordination makes that difficult.'],
  ['takeaway', 'Learning quantum by writing quantum programs', 'Mariia learned on the job while helping build Q#. She uses hands-on exercises to teach quantum programming and error correction.'],
  ['takeaway', 'Could linked atomic clocks improve measurements?', 'Kobra explores how entanglement might help improve measurements in a network of quantum sensors. Her research journey also shows the role mentors can play in building confidence.']
];

const dist = path.join(__dirname, 'dist');
fs.mkdirSync(path.join(dist, 'media'), { recursive: true });
function media(source, name) {
  const extension = path.extname(source).replace('.jfif', '.jpg');
  const target = 'media/' + name + extension;
  fs.copyFileSync(path.resolve(__dirname, '..', source), path.join(dist, target));
  return target;
}
const guests = window.womenInQuantumData.filter(guest => guest.releaseOrder).sort((a, b) => a.releaseOrder - b.releaseOrder);
if (guests.length !== 24 || guests.some((guest, index) => guest.releaseOrder !== index + 1)) {
  throw new Error('Expected a continuous sequence of 24 podcast episodes');
}
const calendar = guests.map((guest, index) => {
  const [kind, headline, summary] = features[index];
  const day = index + 1;
  return { day, kind, headline, summary, name: guest.name,
    portrait: media(guest.imageSrc, `guest-${day}`),
    image: kind === 'infographic' ? media(guest.infographicSrc, `infographic-${day}`) : null,
    video: kind === 'clip' && guest.clipSrc ? media(guest.clipSrc, `clip-${day}`) : null,
    clip: kind === 'clip' ? guest.clipExternalUrl || null : null,
    episode: guest.youtubeEpisodeUrl || guest.podcastUrl || null };
});
media('logo.jpg', 'logo');
const animation = 'threejs-animations/finding-your-place/Finding-Your-Place-in-Quantum';
media(animation + '.mp4', 'finding-your-place');
const captions = fs.readFileSync(path.resolve(__dirname, '..', animation + '.srt'), 'utf8');
fs.writeFileSync(path.join(dist, 'media/finding-your-place.vtt'), 'WEBVTT\n\n' + captions.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2'));
fs.writeFileSync(path.join(dist, 'episodes.js'), 'window.adventEpisodes = ' + JSON.stringify(calendar, null, 2) + ';\n');
