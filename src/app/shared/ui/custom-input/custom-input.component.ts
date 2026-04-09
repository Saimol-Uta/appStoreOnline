import { Component, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { IonItem, IonIcon, IonInput, IonButton } from '@ionic/angular/standalone';
// import { addIcons } from 'ionicons';
// import { mailOutline, shieldHalfOutline, shieldOutline, lockClosedOutline, logInOutline, createOutline, personAddOutline, personOutline, eyeOffOutline, eyeOutline, add } from "ionicons/icons";


@Component({
    selector: 'app-custom-input',
    templateUrl: './custom-input.component.html',
    styleUrls: ['./custom-input.component.scss'],
    imports: [IonItem, IonIcon, IonInput, IonButton, ReactiveFormsModule]
})
export class CustomInputComponent implements OnInit {
    @Input() control!: FormControl;
    @Input() type!: string;
    @Input() label!: string;
    @Input() autocomplete!: string;
    @Input() clearInput: boolean = false;
    @Input() icon!: string;
    isPassword!: boolean;
    hide: boolean = true;

    constructor() {
        this.registryIcons();
    }

    showOrHidePassword() {
        this.hide = !this.hide;
        if (this.hide) {
            this.type = 'password';
        } else {
            this.type = 'text';
        }
    }

    registryIcons() {
        // addIcons({ shieldOutline, mailOutline, lockClosedOutline, logInOutline, createOutline, personAddOutline, personOutline, eyeOffOutline, eyeOutline, add })
    }

    ngOnInit() {
        if (this.type === 'password') this.isPassword = true;
    }

}