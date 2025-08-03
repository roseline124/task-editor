import { Node as PMNode } from "prosemirror-model";

export class TaskItemView {
  dom: HTMLElement;
  contentDOM: HTMLElement;

  constructor(node: PMNode) {
    this.dom = document.createElement("li");
    this.dom.setAttribute("data-task-item", "true");
    this.dom.removeAttribute("contenteditable");

    const checkbox = document.createElement("input");
    checkbox.name = "task-item-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = node.attrs.done;
    checkbox.setAttribute("contenteditable", "false");
    this.dom.appendChild(checkbox);

    this.contentDOM = document.createElement("span");
    this.contentDOM.className = "task-text";
    this.dom.appendChild(this.contentDOM);
  }

  stopEvent() {
    return true;
  }
}
