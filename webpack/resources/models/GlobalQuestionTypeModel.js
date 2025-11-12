import Validate from '../utils/validate'

class GlobalQuestionTypeModel {
  constructor(node) {
    this.node = node || {}
    this._isInputText = false
    this._isTextarea = false
    this._isInputPhone = false
    this._isInputFile = false
    this._isInputFileInterpreter = false
    this._isSimpleChoice = false
    this._isMultipleChoice = false
    this._isDefault = false
    this.computeData()
  }

  get id() {
    return this.node.id
  }

  get slug() {
    return this.node.slug
  }

  computeData() {
    switch (this.slug) {
      case 'email':
        this._icon = 'mdi-email-outline'
        this._label = 'Correo electrónico'
        this._isInputText = true
        break

      case 'short-text':
        this._icon = 'mdi-text-short'
        this._label = 'Respuesta de 1 linea'
        this._isInputText = true
        break

      case 'phone':
        this._icon = 'mdi-phone-outline'
        this._label = 'Teléfono'
        this._isInputPhone = true
        break

      case 'long-text':
        this._icon = 'mdi-text'
        this._label = 'Respuesta de varias lineas'
        this._isTextarea = true
        break

      case 'url':
        this._icon = 'mdi-web'
        this._label = 'Url de una web'
        this._isInputText = true
        break

      case 'file':
        this._icon = 'mdi-paperclip'
        this._label = 'Archivo'
        this._isInputFile = true
        break

      case 'file-interpreter':
        this._icon = 'mdi-paperclip'
        this._label = 'Archivo Interpretativo'
        this._isInputFile = true
        this._isInputFileInterpreter = true
        break

      case 'simple-choice':
        this._icon = 'mdi-web'
        this._label = 'Opción simple'
        this._isSimpleChoice = true
        break

      case 'multiple-choice':
        this._icon = 'mdi-web'
        this._label = 'Opción múltiple'
        this._isMultipleChoice = true
        break

      case 'document-type':
        this._icon = 'mdi-card-account-details-outline'
        this._label = 'Tipo documento de identidad'
        this._isDefault = true
        break

      case 'document-number':
        this._icon = 'mdi-text-short'
        this._label = 'Numero de Documento de identidad'
        this._isDefault = true
        break

      default:
        this._icon = ''
        this._label = ''
        this._isInputText = true
        break
    }
  }

  get icon() {
    return this._icon
  }

  get label() {
    return this._label
  }

  get isInputText() {
    return this._isInputText
  }

  get isTextArea() {
    return this._isTextarea
  }

  get isInputPhone() {
    return this._isInputPhone
  }

  get isInputFile() {
    return this._isInputFile
  }

  get isInputFileInterpreter() {
    return this._isInputFileInterpreter
  }

  get isSimpleChoice() {
    return this._isSimpleChoice
  }

  get isMultipleChoice() {
    return this._isMultipleChoice
  }

  get isDefault() {
    return this._isDefault
  }
  /**
   *
   * @param {string} value
   * @returns {boolean}
   */
  isValid(value) {
    const validate = new Validate()

    switch (this.slug) {
      case 'url':
        validate.validate([
          {
            validators: { url: { message: 'Is not an url' } },
            value: value,
          },
        ])
        return validate.isValid()

      case 'email':
        validate.validate([
          {
            validators: { email: { message: 'Is not an email' } },
            value: value,
          },
        ])
        return validate.isValid()

      case 'file':
        validate.validate([
          {
            validators: {
              file: { type: 'application/pdf', message: 'Is not allow file' },
            },
            value: value,
          },
        ])
        return validate.isValid()
      case 'file-interpreter':
        validate.validate([
          {
            validators: {
              file: { type: 'application/pdf', message: 'Is not allow file' },
            },
            value: value,
          },
        ])
        return validate.isValid()
      default:
        return true
    }
  }

  getValidators() {
    let validators = {}
    switch (this.slug) {
      case 'url':
        validators = {
          url: {
            message: 'WRONG_URL_FORMAT',
          },
        }
        break
      case 'email':
        validators = {
          email: {
            message: 'WRONG_EMAIL_FORMAT',
          },
        }
        break
      case 'phone':
        validators = {
          custom: {
            validate: v => v.length > 4,
            message: 'WRONG_PHONE_FORMAT',
          },
        }
        break
      case 'file':
        validators = {
          file: {
            message: 'WRONG_FILE_FORMAT',
            type: 'application/pdf',
          },
          custom: {
            validate: v => v.size < 10000000,
            message: 'WRONG_FILE_SIZE',
          },
        }
        break
      case 'file-interpreter':
        validators = {
          file: {
            message: 'WRONG_FILE_FORMAT',
            type: 'application/pdf',
          },
          custom: {
            validate: v => v.size < 10000000,
            message: 'WRONG_FILE_SIZE',
          },
        }
        break
      default:
        break
    }
    return validators
  }
}

export default GlobalQuestionTypeModel
