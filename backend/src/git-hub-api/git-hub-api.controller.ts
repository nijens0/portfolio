import {Controller, Get, Query} from "@nestjs/common";
import {GitHubApiService} from "./git-hub-api.service";
import {ContributionQueryDto} from "./dto/ContributionQueryDto";

@Controller('git-hub-api')
export class GitHubApiController {

    constructor(private readonly gitHubApiService: GitHubApiService) {
    }

    @Get('contribution-year-calendar')
    getContributionYearCalendar() {
        return this.gitHubApiService.getContributionYearCalendar();
    }

    @Get('contribution-half-year-calendar')
    getContributionHalfYearCalendar() {
        return this.gitHubApiService.getContributionHalfYearCalendar();
    }

    @Get('contribution-history')
    getContributionHistory(@Query() dto: ContributionQueryDto) {
        return this.gitHubApiService.getContributionHistory(dto);
    }

    @Get('last-updated')
    getLastUpdatedAt() {
        return this.gitHubApiService.getLastUpdatedAt();
    }
}