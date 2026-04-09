import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, shieldHalfOutline, shieldOutline, lockClosedOutline, logInOutline, createOutline, personAddOutline, personOutline, eyeOffOutline, eyeOutline, add, checkmarkCircleOutline, closeCircleOutline, trashOutline } from "ionicons/icons";


@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
    constructor() {
        addIcons({ shieldOutline, shieldHalfOutline, mailOutline, lockClosedOutline, logInOutline, createOutline, personAddOutline, personOutline, eyeOffOutline, eyeOutline, add, checkmarkCircleOutline, closeCircleOutline, trashOutline })
    }
}
