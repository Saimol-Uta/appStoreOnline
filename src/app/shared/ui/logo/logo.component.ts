import { Component, OnInit } from '@angular/core';
import { IonIcon, IonText, IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
    selector: 'app-logo',
    templateUrl: './logo.component.html',
    styleUrls: ['./logo.component.scss'],
    imports: [IonRouterOutlet, IonApp, IonIcon, IonText]
})
export class LogoComponent implements OnInit {

    constructor() { }

    ngOnInit() { }

}
