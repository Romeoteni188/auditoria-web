import PublicGlobalQuestionTypeCollection from "../collections/PublicGlobalQuestionTypeCollection";
import Validate from "../utils/validate2";
import PublicGlobalQuestionModel from "./publicGlobalQuestionModel";

class JobAnswer {
  /**
   *
   * @param {PublicGlobalQuestionModel} question
   * @param {String|String[]|File} answer
   */
  constructor(question, answer,questionTypes) {
    this._question = question;
    this._answer = answer;
    this._error = "";
    this._questionTypes =  questionTypes;
    this._type = questionTypes.items.find(
      type => type.id === this.question.globalQuestionTypeId
    );
  }

  get question() {
    return this._question;
  }

  get answer() {
    return this._answer;
  }
  get type() {
    return this._type;
  }
  get error() {
    return this._error;
  }

  set answer(value) {
    this._answer = value;
  }

  get applicationNode() {
    return {
      global_question_id: this.question.id,
      answer: this.answer,
    }
  }

  get applicationOptionNode() {
    return {
      global_question_option_id: this.question_option.id,
    }
  }

  setError($val){
    this._error = $val
  }

  async validate() {

    const squirrel = new Validate();

      let options = [{
        value:this.answer,
        validators: {}
      }];

      if(this.question.isRequired){

        options[0].validators.required = {
              message: "REQUIRED_FIELD"
            }
      }

      if (this.answer && this.type) {

          const validators = this.type.getValidators();

          Object.entries(validators).forEach(entry => {
            const [key,value] = entry;
            options[0].validators[key] = value
          });
      }

      await squirrel.validate(options);


    if (squirrel.isValid()) {
      this.setError("");
    }
    else{
      this.setError(squirrel.getErrors()[0]);
      return false;
    }
    return true;
  }

  setEmptyAnswer() {
    if (this.type.slug === 'multiple-choice') {
      this._answer = [];
    }

    else {
      this._answer = '';
    }
  }
}

export default JobAnswer;
