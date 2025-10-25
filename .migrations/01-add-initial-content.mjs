import * as dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config({ path: '.env.local' });

const {
  PRISMIC_REPOSITORY_NAME,
  PRISMIC_WRITE_TOKEN,
  PRISMIC_MIGRATION_API_ENDPOINT,
} = process.env;

// Helper to format a string into Prismic's Rich Text structure
const toRichText = (text) => {
  if (!text) return [];
  return [{ type: 'paragraph', text, spans: [] }];
};

// Helper to format a URL into Prismic's Link structure
const toLink = (url) => {
    if (!url) return null;
    return { link_type: 'Web', url };
}

const jobPostings = [
    {
        title: 'Constable (Delhi Police)',
        organization: 'SSC',
        post_name: 'Constable (Delhi Police)',
        total_vacancy: 7565,
        qualification: toRichText('12th'),
        application_end_date: '2025-10-31',
        brief_information: toRichText('See SSC Admit Card table below'),
        apply_online_link: toLink('#'),
        admit_card_link: toLink('#'),
    },
    {
        title: 'NTPC Traffic Asst/Station Master/Other',
        organization: 'RRB',
        post_name: 'NTPC Traffic Asst/Station Master/Other',
        total_vacancy: 5810,
        qualification: toRichText('Graduate'),
        application_end_date: '2025-11-20',
        brief_information: toRichText('See RRB NTPC below'),
        apply_online_link: toLink('#'),
        admit_card_link: toLink('#'),
    },
    {
        title: 'Apprentices',
        organization: 'ONGC',
        post_name: 'Apprentices',
        total_vacancy: 2623,
        qualification: toRichText('ITI/Diploma/Graduate'),
        application_end_date: '2025-11-06',
        brief_information: toRichText('See ONGC Admit below'),
        apply_online_link: toLink('#'),
        admit_card_link: toLink('#'),
    },
    {
        title: 'Soldier',
        organization: 'Territorial Army',
        post_name: 'Soldier',
        total_vacancy: 1426,
        qualification: toRichText('10th/12th'),
        application_end_date: '2025-12-01',
        brief_information: toRichText('See Admit below'),
        apply_online_link: toLink('#'),
        admit_card_link: toLink('#'),
    },
    {
        title: 'Constable GD',
        organization: 'BSF',
        post_name: 'Constable GD',
        total_vacancy: 391,
        qualification: toRichText('10th'),
        application_end_date: '2025-11-04',
        brief_information: toRichText('See Admit below'),
        apply_online_link: toLink('#'),
        admit_card_link: toLink('#'),
    },
    {
        title: 'Business Dev. Mgr',
        organization: 'APEDA',
        post_name: 'Business Dev. Mgr',
        total_vacancy: 8,
        qualification: toRichText('BVSc/Agric/BSc'),
        application_end_date: '2025-11-06',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'MSW, Vehicle Mechanic',
        organization: 'BRO',
        post_name: 'MSW, Vehicle Mechanic',
        total_vacancy: 542,
        qualification: toRichText('ITI/10th'),
        application_end_date: '2025-11-24',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Senior Tech Asst.',
        organization: 'RITES',
        post_name: 'Senior Tech Asst.',
        total_vacancy: 600,
        qualification: toRichText('Diploma/BSc'),
        application_end_date: '2025-11-12',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Apprentice',
        organization: 'NEEPCO',
        post_name: 'Apprentice',
        total_vacancy: 98,
        qualification: toRichText('8th/10th/ITI/Diploma'),
        application_end_date: '2025-11-08',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Technician',
        organization: 'ISRO',
        post_name: 'Technician',
        total_vacancy: 141,
        qualification: toRichText('ITI/Diploma/BSc'),
        application_end_date: '2025-11-14',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Asst. Foreman',
        organization: 'SECL',
        post_name: 'Asst. Foreman',
        total_vacancy: 543,
        qualification: toRichText('Diploma/BTech'),
        application_end_date: '2025-11-09',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'ACIO Gr II/Tech',
        organization: 'IB (Intell. Bureau)',
        post_name: 'ACIO Gr II/Tech',
        total_vacancy: 258,
        qualification: toRichText('BTech/MSc'),
        application_end_date: '2025-11-16',
        brief_information: toRichText('See Admit below'),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Officer Trainee',
        organization: 'POWERGRID',
        post_name: 'Officer Trainee',
        total_vacancy: 7,
        qualification: toRichText('LLB'),
        application_end_date: '2025-12-05',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Apprentices',
        organization: 'UCO BANK',
        post_name: 'Apprentices',
        total_vacancy: 532,
        qualification: toRichText('Graduate'),
        application_end_date: '2025-10-30',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'ITI Apprentices',
        organization: 'APSRTC',
        post_name: 'ITI Apprentices',
        total_vacancy: 277,
        qualification: toRichText('ITI'),
        application_end_date: '2025-11-08',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Officer',
        organization: 'Indian Army',
        post_name: 'Officer',
        total_vacancy: 90,
        qualification: toRichText('12th'),
        application_end_date: '2025-11-13',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Officer',
        organization: 'Federal Bank',
        post_name: 'Officer',
        qualification: toRichText('PG'),
        application_end_date: '2025-10-27',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Manager/Sr Mgr',
        organization: 'Bank of Baroda',
        post_name: 'Manager/Sr Mgr',
        total_vacancy: 50,
        qualification: toRichText('Grad/CA/CS'),
        application_end_date: '2025-10-30',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'Dy Manager',
        organization: 'NHIDCL',
        post_name: 'Dy Manager',
        total_vacancy: 34,
        qualification: toRichText('BTech'),
        application_end_date: '2025-11-03',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
    {
        title: 'LDC/MTS/Others',
        organization: 'DG EME (Army)',
        post_name: 'LDC/MTS/Others',
        total_vacancy: 69,
        qualification: toRichText('10th/12th/Diploma'),
        application_end_date: '2025-11-14',
        brief_information: toRichText(''),
        apply_online_link: toLink('#'),
    },
];

const results = [
    { title: 'SO', organization: 'IBPS', published_date: '2025-10-23' },
    { title: 'Physiotherapist', organization: 'Punjab Sind Bank', published_date: '2025-10-22' },
    { title: 'RPF Constable', organization: 'RPF', published_date: '2025-10-22' },
    { title: 'Grade B', organization: 'RBI', published_date: '2025-10-15' },
    { title: 'CBO', organization: 'SBI', published_date: '2025-10-13' },
    { title: 'Staff Assistant', organization: 'TSCAB', published_date: '2025-10-07' },
    { title: 'Manager/CEO', organization: 'City Union Bank', published_date: '2025-10-07' },
    { title: 'Clerk', organization: 'JDCC Bank', published_date: '2025-10-07' },
    { title: 'Apprentice', organization: 'Indian Bank', published_date: '2025-10-06' },
    { title: 'Senior Advocate', organization: 'NHDC', published_date: '2025-09-25' },
    { title: 'Junior Clerk', organization: 'RRC NWR', published_date: '2025-09-24' },
    { title: 'DEO/Assistant', organization: 'CMD Kerala', published_date: '2025-09-21' },
    { title: 'LDC/Office Attendant', organization: 'BPSC', published_date: '2025-09-15' },
    { title: 'SO', organization: 'UCO Bank', published_date: '2025-09-08' },
    { title: 'Banks Medical Consultant', organization: 'RBI', published_date: '2025-09-06' },
    { title: 'Manager/Officer', organization: 'CBHFL Bank', published_date: '2025-08-31' },
    { title: 'AFO', organization: 'IBPS', published_date: '2025-08-29' },
    { title: 'GDMO', organization: 'SAIL ISP', published_date: '2025-08-27' },
    { title: 'Assistant Manager', organization: 'IOCL', published_date: '2025-08-25' },
    { title: 'LBO', organization: 'Punjab & Sind Bank', published_date: '2025-08-13' },
    { title: 'PO', organization: 'Bank of Baroda', published_date: '2025-08-10' },
    { title: 'Officer/Manager', organization: 'Central Bank of India', published_date: '2025-08-07' },
];

const sanitizeUid = (text) => {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

const createDocument = async (data, type) => {
  const uidSource = type === 'job_post' ? `${data.organization}-${data.post_name}` : `${data.organization}-${data.title}`;
  const uid = sanitizeUid(uidSource);
  const { title, ...restOfData } = data;

  const payload = {
    title,
    uid,
    lang: 'en-us',
    type,
    data: restOfData,
  };

  const response = await fetch(`${PRISMIC_MIGRATION_API_ENDPOINT}/documents`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${PRISMIC_WRITE_TOKEN}`,
      repository: PRISMIC_REPOSITORY_NAME,
    },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    console.log(`Successfully created ${type}: ${title}`);
  } else {
    const error = await response.text();
    console.error(`Error creating ${type}: ${title}`, error);
  }
};

const migrate = async () => {
  // To avoid re-creating existing documents, we'll fetch existing UIDs first.
  const client = prismic.createClient(PRISMIC_REPOSITORY_NAME, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    fetch,
  });

  const existingJobPostUids = await client.getAllByType('job_post').then(docs => docs.map(doc => doc.uid));
  const existingResultUids = await client.getAllByType('result').then(docs => docs.map(doc => doc.uid));

  for (const job of jobPostings) {
    const uid = sanitizeUid(`${job.organization}-${job.post_name}`);
    if (!existingJobPostUids.includes(uid)) {
        await createDocument(job, 'job_post');
        await new Promise((resolve) => setTimeout(resolve, 1000)); // 1 second delay
    } else {
        console.log(`Skipping existing job_post: ${job.title}`);
    }
  }

  for (const result of results) {
     const uid = sanitizeUid(`${result.organization}-${result.title}`);
     if (!existingResultUids.includes(uid)) {
        await createDocument(result, 'result');
        await new Promise((resolve) => setTimeout(resolve, 1000)); // 1 second delay
     } else {
        console.log(`Skipping existing result: ${result.title}`);
     }
  }
};

// We need @prismicio/client to check for existing documents
import * as prismic from '@prismicio/client';
migrate();
