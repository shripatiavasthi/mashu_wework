import React from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {BlurView} from '@react-native-community/blur';

const ConfirmationDialog = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Yes, Logout',
  cancelText = 'Cancel',
  blurType = 'light',
}) => {
  if (!visible) return null;

  return (
    <Modal transparent={true} animationType="fade" visible={visible}>
      <BlurView style={styles.absolute} blurAmount={1} blurType={blurType} />
      <View style={styles.container}>
        <View style={styles.dialogBox}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}>
              <Text style={styles.cancelText}>{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.confirmButton]}
              onPress={onConfirm}>
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialogBox: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'lato',
    textAlign: 'center',
    color: '#414241',
    height:27,
  },
  message: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
    fontFamily: 'lato',
    color: '#414241',
    lineHeight:24,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginHorizontal: 5,
    height: 48,
    justifyContent: 'center',
    borderRadius: 8,
  },
  cancelButton: {
    backgroundColor: 'white',
    borderColor: '#D3D3D3',
    borderWidth: 1,
    width: 127,
  },
  confirmButton: {
    backgroundColor: '#414241',
    width: 127,
  },
  cancelText: {
    color: '#414241',
    fontFamily: 'lato',
  },
  confirmText: {
    color: '#fff',
    fontFamily: 'lato',
  },
});

export default ConfirmationDialog;
