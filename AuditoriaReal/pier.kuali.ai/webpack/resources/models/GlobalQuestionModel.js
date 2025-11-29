import { v4 as uuidv4 } from 'uuid'
import PublicGlobalQuestionTypeCollection from '../collections/PublicGlobalQuestionTypeCollection'
import GlobalQuestionOptionModel from './globalQuestionOption'

class GlobalQuestionModel {
  constructor(node) {
    this._init(node)
  }

  _init(node) {
    this.node = node || {}
  }

  setNode(node) {
    this._init(node)
  }

  get id() {
    return this.node.id
  }

  get key() {
    return this.id || uuidv4()
  }

  get question() {
    return this.node.question
  }

  get originId() {
    return this.node.origin_id
  }

  get originType() {
    return this.node.origin_type
  }

  get position() {
    return this.node.position
  }

  /** @returns {Boolean} */
  get isRequired() {
    return this.node.is_required
  }

  get requiredText() {
    if (this.isRequired) {
      return 'Requerido'
    }

    return 'Opcional'
  }

  get globalQuestionTypeId() {
    return this.node.global_question_type_id
  }

  get globalQuestionOptions() {
    return this.node.global_question_options.map(
      item => new GlobalQuestionOptionModel(item),
    )
  }

  get showAs() {
    return this.node.show_as
  }

  get isHidden() {
    return this.node.is_hidden
  }

  set id(value) {
    this.node.id = value
  }

  set question(value) {
    this.node.question = value
  }

  set globalQuestionTypeId(value) {
    this.node.global_question_type_id = value
  }

  /** @param {Boolean} value */
  set isRequired(value) {
    this.node.is_required = value
  }

  setJob(jobId) {
    this.node.origin_type = `App\\Models\\Job`
    this.node.origin_id = jobId
  }

  getNode() {
    return {
      id: this.id,
      question: this.question,
      global_question_type_id: this.globalQuestionTypeId,
      origin_id: this.originId,
      origin_type: this.originType,
      is_required: this.isRequired,
    }
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isInputText(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isInputText
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isTextArea(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isTextArea
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isInputPhone(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isInputPhone
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isInputFile(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isInputFile
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isInputFileInterpreter(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isInputFileInterpreter
  }

  isSimpleChoice(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isSimpleChoice
  }

  /** @param {PublicGlobalQuestionTypeCollection} questionTypes */
  isMultipleChoice(questionTypes) {
    const type = questionTypes.items.find(
      type => type.id === this.globalQuestionTypeId,
    )
    return type?.isMultipleChoice
  }

  getQuestionType() {
    if (this.isInputFile) return 'text'
    if (this.isTextArea) return 'textarea'
    if (this.isInputPhone) return 'phone'
    if (this.isInputFile) return 'file'
    if (this.isInputFile) return 'file-interpreter'
    if (this.isSimpleChoice) return 'radio'
    if (this.isMultipleChoice) return 'checkbox'
    return 'undefined'
  }
}

export default GlobalQuestionModel
