import { useEffect, useState } from "react";
import {
    initialize,
    readRecords,
    requestPermission,
} from 'react-native-health-connect';

export function useSteps() {
    const reload = () => {
        setSteps({steps: 0, loaded: false, reload});
    }
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const end = new Date()
    end.setHours(23, 59, 59, 999)
    const [steps, setSteps] = useState({steps: 0, loaded: false, reload});
    useEffect(() => {
        if (!steps.loaded) {
            initialize().then(() => {
                requestPermission([
                    {
                        accessType: "read",
                        recordType: "Steps"
                    }
                ]).then(() => {
                    readRecords("Steps", {
                        timeRangeFilter: {
                            operator: "between",
                            startTime: start.toISOString(),
                            endTime: end.toISOString()
                        }
                    }).then((records) => {
                        console.log(records);
                        setSteps({steps: records.records.reduce((a, b) => a + b.count, 0), loaded: true, reload});
                    })
                })
            })
        }
    }, [steps.loaded]);
    return steps;
}
