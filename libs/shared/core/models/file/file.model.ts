export class FileModel {
  name: string;

  information: string;

  url: string;

  constructor(name: string, url: string, information: string) {
    this.name = name;
    this.url = url;
    this.information = information;
  }
}
