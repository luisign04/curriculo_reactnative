import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet, Linking } from 'react-native';
import { Section } from '../components/Section';


export const Home = () => {
    return (
        <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../assets/foto.jpeg")}
          style={styles.photo}
        />
        <Text style={styles.name}>Luís Augusto</Text>
        <Text style={styles.role}>Estágio na área de desenvolvimento de Software</Text>
      </View>

        <Section title="Contato">
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('mailto:oluisaugusto04@gmail.com')}>
          ✉️ E-mail
        </Text>
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('https://github.com/luisign04')}>
          💻 GitHub
        </Text>
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('https://linkedin.com/in/luís-a-b-de-lima')}>
          🔗 LinkedIn
        </Text>
        <Text
            style={styles.link}
            onPress={() => Linking.openURL('tel:+5581999999999')}>
             📞 Telefone: (81) 99999-9999
        </Text>

      </Section>

    
      <Section title="Formação">
        <Text>• Análise e desenvolvimento de Sistemas - Faculdade Senac Recife  2024 - 2026 (Cursando)</Text>
      </Section>

      <Section title="Cursos">
        <Text>• Segurança de Endpoint - Cisco Network Academy</Text>
        <Text>• Rottas e HTTP, Fundamentos, Flask: primeiro framework</Text>

      </Section>


      <Section title="Experiências">
        <Text>• Projeto Integrador - Registro de Ocorrências para o Corpo de Bombeiros.</Text>
        <Text> Construí um CRUD aplicando Node.js e TypeScript no backend e React no frontend, aprimorando minhas habilidades full‑stack.</Text>
        <Text>• Residência Tecnológica com a Empresa Deloitte (Em andamento).</Text>
        <Text>• Residência Tecnológica com o Banco do Brasil</Text>
        <Text>Experiência em gamificação e prototipagem no Figma, criando componentes funcionais com React</Text>

      </Section>

      <Section title='Idiomas'>
        <Text>Inglês: Técnico, com capacidade de ler documentações e consumir conteúdos</Text>
      </Section>

      <Section title='Sklls'>
        <Text>Linguagens: JavaScript, Python, Java (Nível Inciante)</Text>
        <Text>Front-End: HTML,CSS, Bootsrap5,React</Text>
        <Text>Backend: Node.js </Text>
        <Text>Sistemas Operacionais: Linux (Debian e Arch) e Windows</Text>
      </Section>

      
    </ScrollView>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222',
  },
  role: {
    fontSize: 16,
    color: '#555',
  },
  link: {
    color: '#007bff',
    marginBottom: 4,
  },
});


