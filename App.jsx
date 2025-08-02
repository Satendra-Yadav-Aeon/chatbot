import React, { useEffect, useState } from 'react';
import { SafeAreaView, TextInput, Button, Text, View, ScrollView, StyleSheet } from 'react-native';
import { sendMessageToGemini } from './src/services/GeminiAPI';
import { loadPdfContext } from './src/utils/loadPdf';

const App = () => {
  const [userInput, setUserInput] = useState('');
  const [chat, setChat] = useState([]);
  const [pdfContext, setPdfContext] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [inputHeight, setInputHeight] = useState(40);

  useEffect(() => {
    const loadContext = async () => {
      const text = await loadPdfContext();
      setPdfContext(text);
    };
    loadContext();
  }, []);


  const handleSend = async () => {
    if (!userInput.trim()) return;

    const userMessage = userInput;
    setChat((prev) => [...prev, { sender: 'user', message: userMessage }]);
    setUserInput('');
    setIsThinking(true);

    setChat((prev) => [...prev, { sender: 'bot', message: 'Thinking...' }]);

    const botReply = await sendMessageToGemini(userMessage, pdfContext);
    setChat((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = { sender: 'bot', message: botReply };
      return updated;
    });
    setIsThinking(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.chatBox}>
        {chat.length === 0 ? (
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Welcome to AeonBot !</Text>
          </View>
        ) : (
          chat.map((item, index) => (
            <View
              key={index}
              style={item.sender === 'user' ? styles.userMsg : styles.botMsg}>
              <Text>{item.message}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          value={userInput}
          onChangeText={setUserInput}
          placeholder="Ask me anything..."
          style={[styles.input, { height: Math.max(40, inputHeight) }]}
          placeholderTextColor="#999"
          multiline
          onContentSizeChange={(e) =>
            setInputHeight(e.nativeEvent.contentSize.height)
          }
        />
        <Button title="Send" onPress={handleSend} disabled={isThinking}/>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 10,
    backgroundColor: 'white' 
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 300,
  },
  welcomeText: {
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
  },
  chatBox: { 
    flex: 1, 
    marginBottom: 10
  },
  inputRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  input: {
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ccc',
    marginRight: 10, 
    padding: 8, 
    borderRadius: 5,
    backgroundColor: '#F1F0F0',
    padding: 10
  },
  userMsg: {
    alignSelf: 'flex-end', 
    backgroundColor: '#DCF8C6',
    padding: 8, 
    marginVertical: 10, 
    borderRadius: 8,
    maxWidth: '70%',
    minWidth: '30%',
  },
  botMsg: {
    alignSelf: 'flex-start', 
    backgroundColor: '#F1F0F0',
    padding: 8, 
    marginVertical: 2, 
    borderRadius: 8,
    maxWidth: '90%',
    minWidth: '50%',
  },
});

export default App;
