import React, { useState, useRef, useEffect } from "react";
import { 
  View, Text, TextInput, Switch, Pressable, Alert, 
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform 
} from "react-native";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [subscribe, setSubscribe] = useState(false);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});

  const passwordRef = useRef();

  // Функция динамической валидации
  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Имя не может быть пустым";
    } else if (name.trim().length < 2) {
      newErrors.name = "Имя должно быть минимум 2 символа";
    }

    if (!email.trim()) {
      newErrors.email = "Email не может быть пустым";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Введите корректный email";
    }

    if (!password) {
      newErrors.password = "Пароль не может быть пустым";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен быть минимум 6 символов";
    }

    if (comment.length > 200) {
      newErrors.comment = "Комментарий не может быть длиннее 200 символов";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [name, email, password, comment]);

  const handleRegister = () => {
    if (validate()) {
      Alert.alert(
        "Регистрация успешна",
        `Имя: ${name}\nEmail: ${email}\nПароль: ${password}\nПодписка: ${subscribe ? "Да" : "Нет"}\nКомментарий: ${comment}`
      );

      // Очистка формы
      setName("");
      setEmail("");
      setPassword("");
      setSubscribe(false);
      setComment("");
      setErrors({});
    } else {
      Alert.alert("Ошибка", "Проверьте правильность заполнения полей");
    }
  };

// Базовая структура компонента
return (
  <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Форма регистрации</Text>
        
      {/* Поле имени */}
      <TextInput
        style={styles.input}
        placeholder="Имя"
        value={name}
        onChangeText={setName}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current.focus()}
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      {/* Поле email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      {/* Поле пароля */}
      <TextInput
        style={styles.input}
        placeholder="Пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        returnKeyType="next"
        ref={passwordRef}
      />
      {errors.password && <Text style={styles.error}>{errors.password}</Text>}

      {/* Поле комментария */}
      <TextInput
        style={[styles.input, styles.commentInput]}
        placeholder="Комментарий (максимум 200 символов)"
        value={comment}
        onChangeText={setComment}
        multiline={true}
        numberOfLines={4}
        maxLength={200}
        textAlignVertical="top"
      />
      <Text style={styles.charCount}>{comment.length}/200</Text>
      {errors.comment && <Text style={styles.error}>{errors.comment}</Text>}

      {/* Переключатель подписки */}
      <View style={styles.switchContainer}>
        <Text>Подписка на новости:</Text>
        <Switch 
          value={subscribe} 
          onValueChange={setSubscribe}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={subscribe ? "#f5dd4b" : "#f4f3f4"}
        />
      </View>

      {/* Кнопка регистрации */}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>Зарегистрироваться</Text>
      </Pressable>
          
    </ScrollView>
  </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "stretch",
    paddingTop: Platform.OS === 'android' ? 80 : 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  commentInput: {
    height: 100,
    textAlignVertical: "top",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 4,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  charCount: {
    textAlign: "right",
    marginBottom: 8,
    color: "#666",
  },
  button: {
    padding: 12,
    backgroundColor: "#0a84ff",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginBottom: 8,
    fontSize: 12,
  },
});

export default RegistrationForm;
