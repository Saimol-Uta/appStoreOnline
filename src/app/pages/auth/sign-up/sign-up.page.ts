import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonItem, IonIcon, IonButton } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/shared/ui/header/header.component';
import { LogoComponent } from 'src/app/shared/ui/logo/logo.component';
import { CustomInputComponent } from 'src/app/shared/ui/custom-input/custom-input.component';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-sign-up',
    templateUrl: './sign-up.page.html',
    styleUrls: ['./sign-up.page.scss'],
    standalone: true,
    imports: [IonButton, IonIcon, IonItem, CommonModule, FormsModule, HeaderComponent,
        LogoComponent, CustomInputComponent, IonContent, ReactiveFormsModule, RouterLink

    ]
})
export class SignUpPage implements OnInit {
    form = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.minLength(3)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
    })
    constructor() { }

    ngOnInit() {
    }

    submit() { }

}
