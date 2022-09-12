import { GLOBAL_ILLUSTRATION } from "../assets/images/global-images";

const SURVEY_QUIZ = [
  {
    id: 0,
    question: 'Date of last shift worked',
    options: [],
    answer: [],
    isSelected: false,
    isMandatory: false,
    type: 'calendar',
    questionType: 'default',
    caption: "",
    validations: null
  },
  {
    id: 1,
    question: 'What type of shift did you work?',
    options: [
      {label: 'Day Shift', value: 'Day Shift'},
      {label: 'Evening Shift', value: 'Evening Shift'},
      {label: 'Night Shift', value: 'Night Shift'},
      {label: '24 hour Shift', value: '24 hour Shift'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'radio',
    caption: "",
    validations: null
  },
  {
    id: 2,
    question:
      'How many hours did you last work (or anticipate that you will work if filling it out for today)?',
    placeholder: 'Enter number of hours',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: true,
    type: 'text',
    caption: "",
    validations: {keyboardType: "number-pad", maxLength: 2}
  },
  {
    id: 3,
    question: 'What type of provider are you?',
    options: [
      {label: 'Physician', value: 'Physician'},
      {label: 'Advanced practice provider', value: 'Advanced practice provider'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'checkbox',
    caption: "",
    validations: null
  },
  {
    id: 4,
    question: 'What type of team were you on?',
    options: [
      {label: 'Learner team', value: 'Learner team'},
      {label: 'Primary team', value: 'Primary team'},
      {
        label: 'Consult or co-management team',
        value: 'Consult or co-management team',
      },
      {label: 'COVID team', value: 'COVID team'},
      {label: 'Oncology team', value: 'Oncology team'},
      {label: 'Addiction medicine team', value: 'Addiction medicine team'},
      {label: 'Other', value: 'Other'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'checkbox',
    caption: "",
    validations: null
  },
  {
    id: 5,
    question: 'Select all of the team members you had with you on this shift',
    options: [
      {label: 'Medical Student', value: 'Medical Student'},
      {label: 'Intern/Resident', value: 'Intern/Resident'},
      {
        label: 'Advanced practice provider',
        value: 'Advanced practice provider',
      },
      {
        label: 'Advanced practice provider fellow',
        value: 'Advanced practice provider fellow',
      },
      {label: 'Scribe', value: 'Scribe'},
      {label: 'Other', value: 'Other'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'checkbox',
    caption: "",
    validations: null
  },
  {
    id: 6,
    question:
      'How many patients was your team responsible for during this shift?',
    placeholder: 'Enter number of patients',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: true,
    type: 'text',
    caption: "<p style='color: #000000; font-size: 12px; font-weight: 400; font-family: 'Poppins-Regular''><strong>Team:</strong> number of patients cared for on a single team (this might include patients cared for by the attending, medical students, other trainees, and APP on a single team).</p>",
    validations: {keyboardType: "number-pad", maxLength: 3},
  },
  {
    id: 7,
    question: 'How many patients did you personally see during this shift?',
    placeholder: 'Enter number of patients',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: true,
    type: 'text',
    caption: "",
    validations: {keyboardType: "number-pad", maxLength: 3}
  },
  {
    id: 8,
    question: 'How many units in the hospital were your patients housed on?',
    placeholder: 'Enter number of patients',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: true,
    type: 'text',
    caption: "<p style='color: #000000; font-size: 12px; font-weight: 400; font-family: 'Poppins-Regular''><strong>Units:</strong> Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>",
    validations: {keyboardType: "number-pad", maxLength: 3}
  },
  {
    id: 9,
    question: 'Thinking about your last shift, please rate how:',
    options: [
      { label: "Mentally demanding?", min: 1, max: 21 },
      { label: "Physically demanding?", min: 1, max: 21 },
      { label: "Hurried or rushed the pace?", min: 1, max: 21 },
      { label: "Successful in accomplishing what you were asked to do?", min: 1, max: 21 },
      { label: "Hard you had to work to accomplish your level of performance?", min: 1, max: 21 },
      { label: "Insecure, discouraged, irritated, stressed, and annoyed?", min: 1, max: 21 },
    ],
    answer: [],
    isSelected: false,
    isMandatory: false,
    type: 'slider',
    caption: "",
    validations: null
  },
  {
    id: 10,
    question: 'How would you rate this shift?',
    options: [
      {label: 'Happy', value: 'Happy', image: GLOBAL_ILLUSTRATION.happy},
      {label: 'Normal', value: 'Normal', image: GLOBAL_ILLUSTRATION.normal},
      {label: 'Sad', value: 'Sad', image: GLOBAL_ILLUSTRATION.sad},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'tab',
    caption: "",
    validations: null
  },
  {
    id: 11,
    question: 'I feel burned out from my work.',
    options: [
      {label: 'Never', value: 'Never'},
      {label: 'Once a week', value: 'Once a week'},
      {label: 'Every day a year or less', value: 'Every day a year or less'},
      {label: 'Once a month or less', value: 'Once a month or less'},
      {label: 'A few times a month', value: 'A few times a month'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'radio',
    caption: "",
    validations: null
  },
  {
    id: 12,
    question:
      'In the past 12 months, how many patient safety events have you observed?',
    options: [
      {label: 'None', value: 'None'},
      {label: '1 to 2', value: '1 to 2'},
      {label: '3 to 5', value: '3 to 5'},
      {label: '6 to 10', value: '6 to 10'},
      {label: '11 or more', value: '11 or more'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'radio',
    caption: "",
    validations: null
  },
  {
    id: 13,
    question: 'How would you rate your division or group on patient safety?',
    options: [
      {label: 'Poor', value: 'Poor'},
      {label: 'Fair', value: 'Fair'},
      {label: 'Good', value: 'Good'},
      {label: 'Very Good', value: 'Very Good'},
      {label: 'Excellent', value: 'Excellent'},
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'radio',
    caption: "",
    validations: null
  },
  {
    id: 14,
    question:
      'Hospital management provides adequate resources to improve patient safety.',
    options: [
      {label: 'Strongly Disagree', value: 'Strongly Disagree'},
      {label: 'Disagree', value: 'Disagree'},
      {
        label: 'Neither Agree nor Disagree',
        value: 'Neither Agree nor Disagree',
      },
      {label: 'Agree', value: 'Agree'},
      {label: 'Strongly Agree', value: 'Strongly Agree'},
      {
        label: "Does not Apply or Don't Know",
        value: "Does not Apply or Don't Know",
      },
    ],
    answer: [],
    isSelected: false,
    isMandatory: true,
    type: 'radio',
    caption: "",
    validations: null
  },
  {
    id: 15,
    question: 'Number of rapid responses/emergencies',
    placeholder: 'Enter number',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: true,
    type: 'text',
    caption: "",
    validations: {keyboardType: "number-pad", maxLength: 3}
  },
  {
    id: 16,
    question: 'In order to do your best work, what needs to happen?',
    placeholder: 'Enter',
    options: [],
    answer: '',
    isSelected: false,
    isMandatory: false,
    type: 'textarea',
    caption: "",
    validations: null,
    caption: "<p style='color: #000000; font-size: 12px; font-weight: 400; font-family: 'Poppins-Regular''><strong>Note:</strong> Do not enter any patient related confidential information</p>",
  },
];

export {SURVEY_QUIZ};
