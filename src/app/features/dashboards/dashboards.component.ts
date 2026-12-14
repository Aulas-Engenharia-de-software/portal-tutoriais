import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTENT_INDEX } from '../../core/content/generated-content-index';
import { getStudyMaterials } from '../../core/content/study-materials';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboards.component.html',
  styleUrl: './dashboards.component.css',
})
export class DashboardsComponent {
  readonly materials = getStudyMaterials(CONTENT_INDEX).filter(
    (entry) => entry.discipline === 'Arquitetura de Software',
  );
}
