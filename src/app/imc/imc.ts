import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-imc',
  standalone: false,
  templateUrl: './imc.html',
  styleUrl: './imc.css',
})
export class Imc {
  imcForm: FormGroup = null as any;
  response: number = 0;
  bmiClass: string = "";
  imagePath: string = '';

  constructor(private formBuilder: FormBuilder) {
    this.imcForm = this.formBuilder.group(
      {
        height: [1.7],
        weight: [59],
      }
    )
  }

  OnKeyUp() {
    let height = this.imcForm?.value.height;

    if (height >= 100) {
      height /= 100;

      this.imcForm.patchValue({
        height: height
      });
    }

    return height;
  }

  Calculate() {
    this.ShowResult();

    let weight = this.imcForm?.value.weight;

    let height = this.OnKeyUp();

    let imc_result = (weight / (height * height));
    let imc_result_rounded = parseFloat(imc_result.toFixed(2));

    let bmi_class = this.GetClass(imc_result);
    let image_path = this.GetImage(bmi_class);

    this.bmiClass = bmi_class;
    this.response = imc_result_rounded;
    this.imagePath = image_path;
  }

  GetClass(result: number): string {
    switch (true) {
      case result < 18.5:
        return "Underweight";
      case result < 25:
        return "Normal";
      case result < 30:
        return "Overweight";
      case result < 35:
        return "Obese I";
      case result < 40:
        return "Obese II";
      case result > 40:
        return "Obese III";
      default:
        return "ERROR";
    }
  }

  GetImage(bmi_class: string): string {
    switch (bmi_class) {
      case "Underweight":
        return 'assets/i.png';
      case "Normal":
        return 'assets/ii.png';
      case "Overweight":
        return 'assets/iii.png';
      case "Obese I":
        return 'assets/iv.png';
      case "Obese II":
        return 'assets/v.png';
      case "Obese III":
        return 'assets/vi.avif';
      default:
        return '';
    }
  }

  ShowResult() {
    let ids: string[] = ['result-div', 'result-image'];

    for (let i = 0; i < ids.length; i++) {
      const element = document.getElementById(ids[i]);

      if (element) {
        element.style.display = 'flex';

        setTimeout(() => {
          element.classList.add('show');
        }, 10);
      }
    }
  }
}
