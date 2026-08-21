import { exec } from "child_process";

export function transcribeAudio(
  filePath: string
): Promise<string> {

  return new Promise(

    (resolve, reject) => {

      exec(
      `python python/transcribe.py "${filePath}"`,

      (error, stdout, stderr) => {

        if (error) {

          console.error(stderr);

          reject(error);

          return;

        }

        resolve(stdout);

      }

    );

  });

}