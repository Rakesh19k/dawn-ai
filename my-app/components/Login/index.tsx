import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { data } from '@/utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { getSettingsAction } from '@/redux/actions';

type Props = {
  readonly navigation: NativeStackNavigationProp<any>;
};

export default function LoginComponent ({ navigation }: Props) {
  const dispatch = useDispatch()
  const email = useSelector((state: RootState) => state.chat.email);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    knowYou: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    knowYou: '',
    agreeTerms: '',
  });

 

  const handleSubmit = () => {
    // Validate all fields
    const newErrors = {
      name: !formData.name ? 'Name is required' : '',
      email: !formData.email ? 'Email is required' : '',
      knowYou: !formData.knowYou ? 'Please select an option' : '',
      agreeTerms: !formData.agreeTerms ? 'You must agree to the terms' : '',
    };

    setErrors(newErrors);

    // Check if there are any errors
    if (Object.values(newErrors).some(error => error !== '')) {
      return;
    }
    navigation.navigate('Terms');

    // If no errors, proceed with form submission
    // Handle form submission logic here
  };


  const renderItem = (item: {value: string, label: string}) => {
    return (
      <View style={styles.item}>
        <Text style={styles.textItem}>{item.label}</Text>
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        To start, complete the following
      </Text>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Name<Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.name ? styles.inputError : null]}
            value={formData.name}
            onChangeText={(value) => {
              setFormData({ ...formData, name: value });
              setErrors({ ...errors, name: '' });
            }}
            placeholder="Enter your name"
          />
          {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, errors.email ? styles.inputError : null]}
            value={formData.email}
            onChangeText={(value) => {
              setFormData({ ...formData, email: value });
              setErrors({ ...errors, email: '' });
            }}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />
          {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Help us get to know you<Text style={styles.required}>*</Text></Text>
          <Dropdown
            style={[styles.dropdown, errors.knowYou ? styles.inputError : null]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={data}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder="Select an option"
            searchPlaceholder="Search..."
            value={formData.knowYou}
            onChange={item => {
                setFormData({ ...formData, knowYou: item.value })
                setErrors({ ...errors, knowYou: '' });
            }}
            renderItem={renderItem}
        />
         {errors.knowYou ? <Text style={styles.errorText}>{errors.knowYou}</Text> : null}
        </View>

        <Text style={styles.helperText}>
          We ask for your email to help us address issues with Dawn or our products.
        </Text>

        <View style={styles.checkboxContainer}>
          <TouchableOpacity 
            style={[styles.checkbox, formData.agreeTerms ? styles.checkboxChecked : null]}
            onPress={() => {
              setFormData({ ...formData, agreeTerms: !formData.agreeTerms });
              setErrors({ ...errors, agreeTerms: '' });
            }}
          >
            {formData.agreeTerms && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>I agree to the </Text>
            <TouchableOpacity onPress={() => Linking.openURL('/terms')}>
              <Text style={styles.link}>Terms of Use</Text>
            </TouchableOpacity>
            <Text style={styles.termsText}> and </Text>
            <TouchableOpacity onPress={() => Linking.openURL('/privacy')}>
              <Text style={styles.link}>Privacy Notice</Text>
            </TouchableOpacity>
          </View>
        </View>
        {errors.agreeTerms ? <Text style={styles.errorText}>{errors.agreeTerms}</Text> : null}

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    marginTop: 25,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  helperText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 8,
  },
  termsText: {
    fontSize: 14,
    color: "#666"
  },
  link: {
    fontSize: 14,
    color: '000',
    fontWeight: '500',
    textDecorationLine: "underline"
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  checkmark: {
    color: 'white',
    fontSize: 14,
  },
  button: {
    marginTop: 16,
    backgroundColor: '#D7D8FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '400',
  },

  dropdown: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 50,
    backgroundColor: 'white',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 1.41,

    elevation: 2,
  },
  icon: {
    marginRight: 5,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textItem: {
    flex: 1,
    fontSize: 16,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  required: {
    color: 'red',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});
