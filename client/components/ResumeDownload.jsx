import { Document, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer';
import { Download } from 'lucide-react';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';

const styles = StyleSheet.create({
  page: { padding: 32, fontSize: 10, fontFamily: 'Helvetica', color: '#111827' },
  h1: { fontSize: 22, fontWeight: 700, marginBottom: 4 },
  h2: { fontSize: 13, fontWeight: 700, marginTop: 14, marginBottom: 6, color: '#0f766e' },
  muted: { color: '#4b5563', marginBottom: 8 },
  item: { marginBottom: 5 },
  small: { color: '#4b5563', fontSize: 9, marginTop: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 }
});

function ResumeDoc({ data }) {
  const { profile = {}, projects = [], skills = [] } = data || {};
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.h1}>{profile?.name}</Text>
        <Text style={styles.muted}>{profile?.title} | {profile?.email} | {profile?.phone} | {profile?.linkedin}</Text>
        <Text style={styles.h2}>About</Text>
        <Text>{profile?.about}</Text>
        <Text style={styles.h2}>Education</Text>
        {(profile?.education || []).map((edu, index) => <Text key={index} style={styles.item}>{edu.degree}, {edu.institution} ({edu.period}) - {edu.score}</Text>)}
        <Text style={styles.h2}>Skills</Text>
        <View style={styles.row}>{skills.map((skill) => <Text key={skill._id}>{skill.name} ({skill.percentage}%)  </Text>)}</View>
        <Text style={styles.h2}>Projects</Text>
        {projects.map((project) => (
          <View key={project._id} style={styles.item}>
            <Text>{project.title}: {project.description}</Text>
            <Text style={styles.small}>{(project.technologies || []).join(', ')}{project.githubUrl ? ` | ${project.githubUrl}` : ''}</Text>
          </View>
        ))}
        <Text style={styles.h2}>Achievements</Text>
        {(profile?.achievements || []).map((achievement, index) => <Text key={index}>- {achievement}</Text>)}
        <Text style={styles.h2}>Languages</Text>
        <Text>{(profile?.languages || []).join(', ')}</Text>
      </Page>
    </Document>
  );
}

export default function ResumeDownload() {
  const { data, loading } = useApi(api.getResume, []);
  if (loading || !data) return <button className="btn-primary opacity-70"><Download size={18} /> Preparing Resume</button>;
  return (
    <PDFDownloadLink document={<ResumeDoc data={data} />} fileName={`${data.profile?.name || 'portfolio'}-resume.pdf`} className="btn-primary">
      {({ loading: pdfLoading }) => <><Download size={18} /> {pdfLoading ? 'Generating' : 'Download Resume'}</>}
    </PDFDownloadLink>
  );
}
