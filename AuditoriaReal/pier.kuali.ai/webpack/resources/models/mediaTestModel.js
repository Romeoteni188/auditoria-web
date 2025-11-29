import { QuillDeltaToHtmlConverter } from 'quill-delta-to-html';

class MediaTestModel {
  constructor(node) {
    this._init(node)
  }

  _init(node) {
    this.node = node || {}
  }

  setNode(node) {
    this._init(node);
  }

  get id() {
    return this.node.id
  }

  get title() {
    return this.node.title
  }

  get content() {
    return this.node.content
  }

  get type() {
    return this.node.type
  }

  get jobId() {
    return this.node.job_id
  }

  get icon() {
    if (this.isAudio) {
      return 'mdi-microphone-outline'
    }
    else if(this.isVideo) {
      return 'mdi-video-outline'
    }

    return ''
  }

  get isAudio() {
    return this.type === 'audio'
  }

  get isVideo() {
    return this.type === 'video'
  }

  get htmlContent() {
    if (!this.content) {
      return ''
    }

    try {
      const template = JSON.parse(this.content);
      if (template) {
        const converter = new QuillDeltaToHtmlConverter(template.ops);
        return converter.convert();
      }
    } catch (error) {
      console.error('can not parse media test content', this.content);
    }

    return '';
  }

  getNode() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      type: this.type,
    }
  }

  // Setters
  set title(value) {
    this.node.title = value;
  }

  set content(value) {
    this.node.content = value;
  }

  set type(value) {
    this.node.type = value;
  }

  set jobId(value) {
    this.node.job_id = value;
  }
}

export default MediaTestModel
