/**
 * @typedef {Object} Validator
 * @property {Object} [numeric] - validator for numeric
 * @property {string} [numeric.message] - message to show if is not numeric valid
 *
 * @property {Object} [numeric] - validator for numeric
 * @property {string} [numeric.message] - message to show if is not numeric valid
 *
 * @property {Object} [url] - validator for url
 * @property {string} [url.message] - message to show if is not url valid
 *
 * @property {Object} [email] - validator for email
 * @property {string} [email.message] - message to show if is not email valid
 *
 * @property {Object} [required] - validator for required
 * @property {string} [required.message] - message to show if is empty
 *
 * @property {Object} [file] - validator for file
 * @property {string} [file.message] - message to show if is not file valid
 */

/**
 * Validator object
 * @typedef {Object} validateOption
 * @property {Validator} validateOption.validators - Validator object.
 * @property {*} validateOption.value - Value to validate
 */

class Validate {
  /**
   *
   * @param {validateOption[]} [options]
   */
  constructor(options) {
    this.errors = []
    this.options = this.setOptions(options)
  }

  setOptions(options) {
    if (typeof options === 'object' && !(options instanceof Array)) {
      return [options]
    } else {
      return options
    }
  }

  /**
   *
   * @param {validateOption[]} options
   */
  async validate(options = undefined) {
    if (options) {
      this.options = this.setOptions(options)
    }

    for (let i = 0; i < this.options.length; i++) {
      const option = this.options[i]
      const value = option.value
      const validators = option.validators
      let validator

      // ************
      // CUSTOM
      // ************
      if (
        validators.custom &&
        typeof validators.custom.validate === 'function'
      ) {
        const isValid = await validators.custom.validate(value)

        if (!isValid) {
          this.addError(validators.custom.message || '')
          continue
        }
      }

      // ************
      // NUMBER
      // ************
      if (validators.numeric && isNaN(value)) {
        this.addError(validators.numeric?.message || '')
        continue
      }

      // ************
      // BETWEEN
      // ************
      validator = validators.between
      if (validator) {
        // fields: inclusive, min, max, message
        const message = validator?.message || ''
        const vNumber = Number(value)
        if (
          validator?.inclusive &&
          !(vNumber <= validator?.max && vNumber >= validator?.min)
        ) {
          this.addError(message)
          continue
        } else if (
          !validator?.inclusive &&
          !(vNumber < validator?.max && vNumber > validator?.min)
        ) {
          this.addError(message)
          continue
        }
      }

      // ************
      // EMAIL
      // ************
      const regexEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      if (validators.email && !regexEmail.test(value.trim())) {
        this.addError(validators.email.message)
        continue
      }

      // ************
      // URL
      // ************
      const regexUrl = new RegExp(
        '^(https?:\\/\\/)?' + // protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
          '(\\#[-a-z\\d_]*)?$', // fragment locator
        'i',
      )
      if (validators.url && !regexUrl.test(value.trim())) {
        this.addError(validators.url.message)
        continue
      }

      // ************
      // FILE
      // ************
      validator = validators.file
      if (validator && !(value instanceof File)) {
        const message = validator?.message || ''

        this.addError(message)

        if (value.size.size > 10000000) {
          const msg = validator?.message || ''

          this.addError(msg)
        }
        continue
      }

      if (
        validator &&
        option.value &&
        validator.type &&
        option.value.type !== validator.type
      ) {
        const message = validator?.message || ''
        this.addError(message)
        continue
      }

      // ************
      // REQUIRED
      // ************

      if (
        validators.required &&
        (value === '' ||
          typeof value === 'undefined' ||
          value === null ||
          (Array.isArray(value) && value.length == 0))
      ) {
        this.addError(validators.required?.message || '')
        continue
      }
    }
  }

  isValid() {
    return this.errors.length == 0
  }

  concat(validate) {
    this.errors = this.errors.concat(validate.errors)
  }

  addError(error) {
    this.errors.push(error)
  }

  getErrors() {
    return this.errors
  }

  getStrErrors() {
    return `Completa correctamente los siguientes campos: ${this.getRawStrErrors()}`
  }

  getRawStrErrors() {
    return this.errors.join(', ')
  }
}

export default Validate
