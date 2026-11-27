class Calculator {
  #numbers = [{number:""}, {number:""}];
  
  operator = null;

  get activeNumber() {
    const pos = this.operator ? 1 : 0;
    return this.#numbers[pos];
  }

  numbers = {
    0: () => this.activeNumber.number += "0",
    1: () => this.activeNumber.number += "1",
    2: () => this.activeNumber.number += "2",
    3: () => this.activeNumber.number += "3",
    4: () => this.activeNumber.number += "4",
    5: () => this.activeNumber.number += "5",
    6: () => this.activeNumber.number += "6",
    7: () => this.activeNumber.number += "7",
    8: () => this.activeNumber.number += "8",
    9: () => this.activeNumber.number += "9",
  };

  #publish(result) {
    this.control.c();

    this.#numbers[0].number = result.toString();
  };
  
  #operators = {
    "+": () => {
      const result = +this.#numbers[0].number + +this.#numbers[1].number;

      this.#publish(result);
    },

    "-": () => {
      const result = +this.#numbers[0].number - +this.#numbers[1].number;

      this.#publish(result);
    },

    "*": () => {
      const result = +this.#numbers[0].number * +this.#numbers[1].number;

      this.#publish(result);
    },

    "/": () => {
      const result = +this.#numbers[0].number / +this.#numbers[1].number;

      this.#publish(result);
    },

    null() {},
  };
  
  operators = {
    "+": () => {
      if (this.operator && this.activeNumber.number != '') {
        this.control["="]();
      }

      this.operator = "+";
    },
    "-": () => {
      if (this.operator && this.activeNumber.number != '') {
        this.control["="]();
      }

      if (this.#numbers[0].number == "") {
        this.#numbers[0].number = `-${this.#numbers[0].number}`;
      } else {
        this.operator = "-";
      }
    },
    "*": () => {
      if (this.operator && this.activeNumber.number != '') {
        this.control["="]();
      }

      this.operator = "*";
    },
    "/": () => {
      if (this.operator && this.activeNumber.number != '') {
        this.control["="]();
      }

      this.operator = "/";
    },
  };

  decimal = {
    set: () => {
      if (this.activeNumber.number.split(".").length - 1 < 1)
        this.activeNumber.number += "."
    },
  };

  control = {
    "=": () => {
      this.#operators[this.operator]();
    },

    c: () => {
      this.#numbers = [{number:""}, {number:""}];
      this.operator = null;
    },
    
    del: () => {
      if (this.activeNumber.number != '' && this.operator) {
        this.operator = null;
      }

      this.activeNumber.number = this.activeNumber.number.slice(0, -1);
    },
  };
}

const output = document.querySelector("#output");
const input = document.querySelector("#input");
const calculator = new Calculator();

const updateUi = () => {
  output.textContent = `${calculator.operator || ''}${calculator.activeNumber.number}`;
};

input.addEventListener("pointerdown", e => {
  switch (e.target.parentElement.id) {
  case "numbers":
    calculator.numbers[e.target.id]();
    break;

  case "operators":
    calculator.operators[e.target.id]();
    break;
    
  case "decimal":
    calculator.decimal.set();
    break;
    
  case "control":
    calculator.control[e.target.id]();
    break;
  }

  updateUi();
});
